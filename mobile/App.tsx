import { StatusBar } from 'expo-status-bar';
import * as FileSystem from 'expo-file-system/legacy';
import * as Network from 'expo-network';
import * as Sharing from 'expo-sharing';
import { useEffect, useRef, useState } from 'react';
import { ActivityIndicator, BackHandler, Linking, Pressable, SafeAreaView, StyleSheet, Text, View } from 'react-native';
import { WebView, WebViewMessageEvent, WebViewNavigation } from 'react-native-webview';

const APP_ORIGIN = 'https://png-to-svg.github.io';
const APP_URL = `${APP_ORIGIN}/png-to-svg/`;

const DOWNLOAD_BRIDGE = `
  (function () {
    if (window.__pngToSvgDownloadBridge) return;
    window.__pngToSvgDownloadBridge = true;
    document.addEventListener('click', async function (event) {
      var link = event.target && event.target.closest ? event.target.closest('a[download]') : null;
      if (!link || !link.href || !link.href.startsWith('blob:')) return;
      event.preventDefault();
      try {
        var response = await fetch(link.href);
        var blob = await response.blob();
        var reader = new FileReader();
        reader.onloadend = function () {
          var result = String(reader.result || '');
          window.ReactNativeWebView.postMessage(JSON.stringify({
            type: 'download',
            name: link.getAttribute('download') || 'converted-file',
            mime: blob.type || 'application/octet-stream',
            base64: result.split(',')[1] || ''
          }));
        };
        reader.readAsDataURL(blob);
      } catch (error) {
        window.ReactNativeWebView.postMessage(JSON.stringify({ type: 'download-error' }));
      }
    }, true);
  })();
  true;
`;

type DownloadMessage = { type: 'download'; name: string; mime: string; base64: string };

export default function App() {
  const webView = useRef<WebView>(null);
  const [canGoBack, setCanGoBack] = useState(false);
  const [loading, setLoading] = useState(true);
  const [offline, setOffline] = useState(false);
  const [error, setError] = useState(false);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    Network.getNetworkStateAsync().then((state) => {
      setOffline(state.isConnected === false || state.isInternetReachable === false);
    });
  }, []);

  useEffect(() => {
    const subscription = BackHandler.addEventListener('hardwareBackPress', () => {
      if (!canGoBack) return false;
      webView.current?.goBack();
      return true;
    });
    return () => subscription.remove();
  }, [canGoBack]);

  async function saveAndShare(message: DownloadMessage) {
    if (!message.base64 || saving) return;
    setSaving(true);
    try {
      const safeName = message.name.replace(/[^a-zA-Z0-9._-]/g, '_');
      const uri = `${FileSystem.cacheDirectory}${Date.now()}-${safeName}`;
      await FileSystem.writeAsStringAsync(uri, message.base64, { encoding: FileSystem.EncodingType.Base64 });
      if (await Sharing.isAvailableAsync()) {
        await Sharing.shareAsync(uri, { mimeType: message.mime, dialogTitle: 'Save or share converted file' });
      }
    } finally {
      setSaving(false);
    }
  }

  function handleMessage(event: WebViewMessageEvent) {
    try {
      const message = JSON.parse(event.nativeEvent.data);
      if (message.type === 'download') void saveAndShare(message as DownloadMessage);
      if (message.type === 'download-error') setError(true);
    } catch {
      // Ignore messages outside the native bridge.
    }
  }

  function allowNavigation(request: { url: string }) {
    const url = request.url;
    if (url === 'about:blank' || url.startsWith(APP_ORIGIN) || url.startsWith('blob:')) return true;
    if (/^(https?:|mailto:)/.test(url)) void Linking.openURL(url);
    return false;
  }

  function retry() {
    setError(false);
    setOffline(false);
    setLoading(true);
    webView.current?.reload();
  }

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar style="dark" />
      <WebView
        ref={webView}
        source={{ uri: APP_URL }}
        style={styles.webView}
        onNavigationStateChange={(state: WebViewNavigation) => setCanGoBack(state.canGoBack)}
        onShouldStartLoadWithRequest={allowNavigation}
        onMessage={handleMessage}
        injectedJavaScript={DOWNLOAD_BRIDGE}
        injectedJavaScriptBeforeContentLoaded={DOWNLOAD_BRIDGE}
        onLoadStart={() => setLoading(true)}
        onLoadEnd={() => setLoading(false)}
        onError={() => { setLoading(false); setError(true); }}
        onHttpError={(event) => { if (event.nativeEvent.statusCode >= 400) setError(true); }}
        javaScriptEnabled
        domStorageEnabled
        allowsBackForwardNavigationGestures
        mediaPlaybackRequiresUserAction
        setSupportMultipleWindows={false}
      />
      {loading && !error && (
        <View style={styles.overlay} pointerEvents="none">
          <ActivityIndicator size="large" color="#6d5efc" />
          <Text style={styles.muted}>Loading converter…</Text>
        </View>
      )}
      {(error || offline) && (
        <View style={styles.overlay}>
          <Text style={styles.title}>{offline ? 'You are offline' : 'Unable to open the converter'}</Text>
          <Text style={styles.muted}>Connect to the internet and try again.</Text>
          <Pressable style={styles.button} onPress={retry}><Text style={styles.buttonText}>Try again</Text></Pressable>
        </View>
      )}
      {saving && (
        <View style={styles.saving} pointerEvents="none">
          <ActivityIndicator color="#ffffff" />
          <Text style={styles.savingText}>Preparing file…</Text>
        </View>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: '#ffffff' },
  webView: { flex: 1, backgroundColor: '#ffffff' },
  overlay: { position: 'absolute', inset: 0, alignItems: 'center', justifyContent: 'center', gap: 14, padding: 32, backgroundColor: '#f8f7ff' },
  title: { color: '#18172a', fontSize: 22, fontWeight: '700', textAlign: 'center' },
  muted: { color: '#65627a', fontSize: 15, textAlign: 'center' },
  button: { marginTop: 6, paddingHorizontal: 22, paddingVertical: 13, borderRadius: 12, backgroundColor: '#6d5efc' },
  buttonText: { color: '#ffffff', fontSize: 16, fontWeight: '700' },
  saving: { position: 'absolute', left: 20, right: 20, bottom: 24, minHeight: 54, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 12, borderRadius: 14, backgroundColor: '#25233b' },
  savingText: { color: '#ffffff', fontSize: 15, fontWeight: '600' },
});
