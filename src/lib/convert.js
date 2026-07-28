// Client-side image conversion and compression engine.
// Everything runs in the browser. No file ever leaves the device.
import ImageTracer from 'imagetracerjs';
import UPNG from 'upng-js';

const MAX_TRACE_DIM = 1000; // cap trace input for speed and output size

export function formatBytes(bytes) {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

function loadImage(src) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error('decode failed'));
    img.src = src;
  });
}

async function fileToImage(file) {
  const url = URL.createObjectURL(file);
  try {
    const img = await loadImage(url);
    return { img, revoke: () => URL.revokeObjectURL(url) };
  } catch (err) {
    URL.revokeObjectURL(url);
    throw err;
  }
}

function fileToDataURL(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = () => reject(new Error('read failed'));
    reader.readAsDataURL(file);
  });
}

function drawToCanvas(img, { maxDim = 0, fillWhite = false } = {}) {
  let width = img.naturalWidth || img.width;
  let height = img.naturalHeight || img.height;
  let scale = 1;
  if (maxDim && Math.max(width, height) > maxDim) {
    scale = maxDim / Math.max(width, height);
  }
  const w = Math.max(1, Math.round(width * scale));
  const h = Math.max(1, Math.round(height * scale));
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d');
  if (fillWhite) {
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, w, h);
  }
  ctx.drawImage(img, 0, 0, w, h);
  return { canvas, ctx, w, h, naturalW: width, naturalH: height };
}

function canvasToBlob(canvas, mime, quality) {
  return new Promise((resolve, reject) => {
    canvas.toBlob(
      (blob) => (blob ? resolve(blob) : reject(new Error('encode failed'))),
      mime,
      quality
    );
  });
}

function blobResult(blob, ext, mime, width, height) {
  return {
    blob,
    mime,
    ext,
    size: blob.size,
    url: URL.createObjectURL(blob),
    width,
    height,
    text: null,
  };
}

function svgResult(svgText) {
  const blob = new Blob([svgText], { type: 'image/svg+xml' });
  return {
    blob,
    mime: 'image/svg+xml',
    ext: 'svg',
    size: blob.size,
    url: URL.createObjectURL(blob),
    text: svgText,
    width: null,
    height: null,
  };
}

// ---- PNG to SVG ----

export async function pngToSvgTrace(file) {
  const { img, revoke } = await fileToImage(file);
  try {
    const { ctx, w, h, naturalW } = drawToCanvas(img, { maxDim: MAX_TRACE_DIM });
    const imageData = ctx.getImageData(0, 0, w, h);
    const options = {
      ltres: 1,
      qtres: 1,
      pathomit: 8,
      colorsampling: 1,
      numberofcolors: 16,
      mincolorratio: 0,
      colorquantcycles: 3,
      blurradius: 0,
      scale: naturalW / w,
      viewbox: true,
      roundcoords: 2,
    };
    const svg = ImageTracer.imagedataToSVG(imageData, options);
    return svgResult(svg);
  } finally {
    revoke();
  }
}

export async function pngToSvgEmbed(file) {
  const dataURL = await fileToDataURL(file);
  const { img, revoke } = await fileToImage(file);
  const w = img.naturalWidth || img.width;
  const h = img.naturalHeight || img.height;
  revoke();
  const svg =
    `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" ` +
    `viewBox="0 0 ${w} ${h}"><image width="${w}" height="${h}" ` +
    `href="${dataURL}"/></svg>`;
  return svgResult(svg);
}

// ---- Raster to PNG (JPG, WebP) ----

export async function rasterToPng(file) {
  const { img, revoke } = await fileToImage(file);
  try {
    const { canvas, w, h } = drawToCanvas(img);
    const blob = await canvasToBlob(canvas, 'image/png');
    return blobResult(blob, 'png', 'image/png', w, h);
  } finally {
    revoke();
  }
}

// ---- Compressors ----

export async function compressPng(file, quality = 0.8) {
  const { img, revoke } = await fileToImage(file);
  try {
    const { ctx, w, h } = drawToCanvas(img);
    const imageData = ctx.getImageData(0, 0, w, h);
    // quality 1.0 => lossless (cnum 0), lower => fewer colors (median cut)
    const cnum = quality >= 0.98 ? 0 : Math.max(2, Math.min(256, Math.round(quality * 256)));
    const buffer = UPNG.encode([imageData.data.buffer], w, h, cnum);
    const blob = new Blob([buffer], { type: 'image/png' });
    return blobResult(blob, 'png', 'image/png', w, h);
  } finally {
    revoke();
  }
}

export async function compressJpg(file, quality = 0.75) {
  const { img, revoke } = await fileToImage(file);
  try {
    const { canvas, w, h } = drawToCanvas(img, { fillWhite: true });
    const blob = await canvasToBlob(canvas, 'image/jpeg', quality);
    return blobResult(blob, 'jpg', 'image/jpeg', w, h);
  } finally {
    revoke();
  }
}

// ---- SVG minify ----

export function minifySvg(text) {
  let s = String(text);
  s = s.replace(/<\?xml[\s\S]*?\?>/g, '');
  s = s.replace(/<!DOCTYPE[\s\S]*?>/gi, '');
  s = s.replace(/<!--[\s\S]*?-->/g, '');
  s = s.replace(/<metadata[\s\S]*?<\/metadata>/gi, '');
  s = s.replace(/<(sodipodi|inkscape)[^>]*?\/>/gi, '');
  s = s.replace(/<sodipodi:namedview[\s\S]*?<\/sodipodi:namedview>/gi, '');
  // drop editor-only namespaces and attributes
  s = s.replace(/\s(sodipodi|inkscape):[\w-]+="[^"]*"/gi, '');
  s = s.replace(/\sxmlns:(sodipodi|inkscape|dc|cc|rdf)="[^"]*"/gi, '');
  // round long decimals to 2 places
  s = s.replace(/-?\d*\.\d{3,}/g, (m) => {
    const n = parseFloat(m);
    return (Math.round(n * 100) / 100).toString();
  });
  s = s.replace(/>\s+</g, '><');
  s = s.replace(/[\t\n\r]+/g, ' ');
  s = s.replace(/\s{2,}/g, ' ');
  return s.trim();
}

export function minifySvgResult(text) {
  return svgResult(minifySvg(text));
}

// ---- Post conversion compression (offered after any conversion) ----

export async function compressResult(result, quality = 0.8) {
  if (result.mime === 'image/svg+xml') {
    return minifySvgResult(result.text || '');
  }
  if (result.mime === 'image/png') {
    return compressPng(result.blob, quality);
  }
  if (result.mime === 'image/jpeg') {
    return compressJpg(result.blob, quality);
  }
  return result;
}

// ---- Dispatch for a tool + options ----

export async function runEngine(engine, file, opts = {}) {
  switch (engine) {
    case 'png2svg':
      return opts.mode === 'embed' ? pngToSvgEmbed(file) : pngToSvgTrace(file);
    case 'raster2png':
      return rasterToPng(file);
    case 'svgmin': {
      const text = await file.text();
      return minifySvgResult(text);
    }
    case 'compress': {
      const q = typeof opts.quality === 'number' ? opts.quality : 0.75;
      if (opts.outMime === 'image/jpeg') return compressJpg(file, q);
      return compressPng(file, q);
    }
    default:
      throw new Error('unknown engine: ' + engine);
  }
}
