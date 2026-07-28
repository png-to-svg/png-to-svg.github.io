import type { ToolCopy } from '../types';

export const copy: Record<string, ToolCopy> = {
  'png-to-svg': {
    metaTitle: 'PNG to SVG Converter - Free, Private, In-Browser',
    metaDescription:
      'Convert PNG to SVG online for free. Trace flat art into clean vector paths or embed the original image losslessly. Runs entirely in your browser, no upload needed.',
    h1: 'PNG to SVG converter',
    lead: [
      'Turn a PNG into a scalable SVG without installing anything. Drop a file, pick how you want it converted, and download the result in a couple of seconds.',
      'The whole process happens inside your browser. Your image is never sent to a server, so even sensitive artwork stays private.',
    ],
    sections: [
      {
        h2: 'Two ways to convert',
        p: [
          'Vector trace redraws the shapes in your image as real SVG paths. It shines on logos, icons, line art and anything with flat colors, and the output can be recolored or scaled to any size with no loss of quality.',
          'Embed raster wraps the original pixels inside an SVG container. Nothing is redrawn, so photos and detailed graphics keep every bit of detail. This mode is lossless and finishes almost instantly.',
        ],
      },
      {
        h2: 'How to use it',
        p: [
          'Select the PNG you want to convert, then choose vector trace or embed raster depending on the artwork. Trace works best for a small number of solid colors, while embed suits photographs and screenshots.',
          'When the SVG is ready you can download it right away. If the file is larger than you expected, run it through the built-in compressor with a single click.',
        ],
      },
      {
        h2: 'When an SVG is the right choice',
        p: [
          'Vector files stay crisp at any resolution, which makes them ideal for responsive websites, print, and high density screens. A single SVG replaces a whole stack of PNG sizes.',
          'For simple graphics an SVG is often smaller than the original PNG, and because it is text it compresses well, caches cleanly, and can be styled with CSS.',
        ],
      },
      {
        h2: 'Getting the cleanest trace',
        p: [
          'Start from the highest quality PNG you have. A sharp source with clear edges gives the tracer well defined boundaries to follow, and the result needs far less cleanup.',
          'If the trace looks too busy, reduce the number of colors in the original first. Fewer colors mean fewer paths, a smaller file, and a shape that is easier to edit later.',
        ],
      },
    ],
    faq: [
      {
        q: 'Is the converter really free?',
        a: 'Yes. There are no limits, watermarks or sign ups. You can convert as many files as you like.',
      },
      {
        q: 'Are my files uploaded anywhere?',
        a: 'No. Conversion runs locally in your browser using JavaScript, so the image data stays on your machine.',
      },
      {
        q: 'Why does my traced photo look posterized?',
        a: 'Vector trace groups nearby colors into flat regions, which suits logos rather than photos. For a photograph choose the embed raster mode instead.',
      },
      {
        q: 'Can I recolor the traced SVG later?',
        a: 'Yes. Traced output is made of standard path elements, so you can edit fills in any vector editor or directly in the SVG code.',
      },
      {
        q: 'What size of PNG can I convert?',
        a: 'Any size your device can hold in memory. Larger images take a little longer to trace, and the tool scales very big files down for tracing to keep the output manageable.',
      },
    ],
  },
  'jpg-to-svg': {
    metaTitle: 'JPG to SVG Converter - Free Online Vectorizer',
    metaDescription:
      'Convert JPG and JPEG images to SVG for free. Trace them into editable vector paths or embed them losslessly. Everything runs in your browser with no upload.',
    h1: 'JPG to SVG converter',
    lead: [
      'Vectorize a JPG straight from your browser. This tool reads a JPG or JPEG, then either traces it into clean vector paths or wraps it inside an SVG without touching a pixel.',
      'Nothing is uploaded. The conversion runs on your own device, which keeps it quick and completely private.',
    ],
    sections: [
      {
        h2: 'Trace or embed',
        p: [
          'Trace mode is built for graphic content. If your JPG holds a logo, a badge or a simple illustration, tracing rebuilds it from vector shapes that scale forever and stay sharp.',
          'Embed mode keeps the JPG exactly as it is, placed inside an SVG frame. Choose it when you want an SVG file but cannot afford to lose any detail, such as with a photograph.',
        ],
      },
      {
        h2: 'A note on JPG artifacts',
        p: [
          'JPG is a lossy format, so most photos already carry faint compression noise around edges. Tracing can exaggerate that noise into ragged outlines.',
          'For the cleanest trace, prefer a JPG that was saved at high quality, or convert a graphic that has broad areas of flat color rather than fine gradients.',
        ],
      },
      {
        h2: 'How to use it',
        p: [
          'Drop your JPG onto the box, choose the mode, and let the tool work. You will see the original and the SVG side by side with their file sizes.',
          'Download the SVG, and compress it afterward if you want a lighter file. You can switch modes without reloading the page.',
        ],
      },
    ],
    faq: [
      {
        q: 'Can any JPG become a clean vector?',
        a: 'Graphic JPGs with flat colors trace well. Detailed photographs are better handled with the embed mode, which keeps them lossless inside an SVG.',
      },
      {
        q: 'Does the tool re-upload my photo?',
        a: 'No. The JPG is decoded and converted entirely in your browser, so it never leaves your device.',
      },
      {
        q: 'Which mode should I pick?',
        a: 'Use trace for logos and flat art you plan to scale or recolor, and embed for photographs or anything where every pixel matters.',
      },
      {
        q: 'Can I edit the result?',
        a: 'A traced SVG is made of editable paths you can open in any vector editor. An embedded SVG holds the raster image, so it is not path editable.',
      },
    ],
  },
  'jpg-to-png': {
    metaTitle: 'JPG to PNG Converter - Free Online, No Upload',
    metaDescription:
      'Convert JPG and JPEG images to PNG for free. Get a lossless PNG ready for transparency and further editing. Works fully offline in your browser.',
    h1: 'JPG to PNG converter',
    lead: [
      'Change a JPG or JPEG into a PNG in one step. Drop the photo in, wait a moment, and save a fresh PNG that you can edit or place on any background.',
      'Because it runs in the browser, nothing is uploaded and there is no queue to wait in.',
    ],
    sections: [
      {
        h2: 'Why convert JPG to PNG',
        p: [
          'PNG uses lossless compression, so once your image is a PNG, further edits and re-saves will not add the blocky artifacts that repeated JPG saving introduces.',
          'PNG also supports a real alpha channel. Converting first gives you a format that can hold transparency when you later cut out a background.',
        ],
      },
      {
        h2: 'How to use it',
        p: [
          'Pick the JPG file you want to change. The tool decodes it, draws it onto a canvas and encodes a PNG that keeps the original dimensions and colors.',
          'Download the PNG when it appears. If you need a lighter file, the compressor is one click away.',
        ],
      },
      {
        h2: 'Editing after conversion',
        p: [
          'A PNG is the friendlier base for retouching. You can erase a background, layer the image over other artwork, or add a logo without stacking new compression on top.',
          'When the work is done and you want the smallest possible file for the web, convert the finished PNG to JPG or WebP as a final export step.',
        ],
      },
    ],
    faq: [
      {
        q: 'Will the PNG look better than the JPG?',
        a: 'It will not add detail that the JPG lost, but it stops further quality loss during future edits and saves.',
      },
      {
        q: 'Does the PNG have a transparent background?',
        a: 'The converted image keeps the solid background of the JPG. PNG can store transparency, so you can erase the background afterward in an editor.',
      },
      {
        q: 'Is there a file size limit?',
        a: 'The only limit is your device memory, since everything is processed locally. Very large images simply take a little longer.',
      },
      {
        q: 'Why is the PNG bigger than the JPG?',
        a: 'PNG is lossless, so it stores more data than a compressed JPG. That is the trade for cleaner editing and transparency support.',
      },
    ],
  },
  'webp-to-png': {
    metaTitle: 'WebP to PNG Converter - Free, Keeps Transparency',
    metaDescription:
      'Convert WebP images to PNG online for free. Transparency is preserved and the file is decoded locally, so nothing is uploaded to a server.',
    h1: 'WebP to PNG converter',
    lead: [
      'Some apps and older tools still refuse WebP files. This converter turns a WebP into a widely supported PNG while keeping transparency intact.',
      'Everything runs on your device, which keeps the process fast and private.',
    ],
    sections: [
      {
        h2: 'Why you might need PNG instead of WebP',
        p: [
          'WebP is efficient on the web, but not every program reads it. Design software, document editors and some messaging apps expect PNG.',
          'Converting to PNG gives you a file that opens almost anywhere, with the alpha channel carried over so cut out images stay clean.',
        ],
      },
      {
        h2: 'How to use it',
        p: [
          'Drop in a WebP image. The browser decodes it, including any transparency, and re-encodes a lossless PNG at the same resolution.',
          'Save the PNG straight away, and compress it afterward if you want a smaller download.',
        ],
      },
      {
        h2: 'A note on animated WebP',
        p: [
          'WebP can hold animations, much like GIF. A still image converter captures only the first frame, so if you need the motion you want a dedicated GIF or APNG tool.',
          'For the common case of a single picture, one still frame is exactly what people are after, and PNG carries it everywhere.',
        ],
      },
    ],
    faq: [
      {
        q: 'Does it keep transparency?',
        a: 'Yes. Transparent areas in the WebP become transparent areas in the PNG.',
      },
      {
        q: 'Can it handle animated WebP?',
        a: 'It converts the first frame to a still PNG. For animation you would need a GIF or APNG tool instead.',
      },
      {
        q: 'Is the conversion lossless?',
        a: 'The PNG encoding is lossless. If the source WebP was already lossy, that earlier loss remains, but nothing new is added.',
      },
      {
        q: 'Do I need to install anything?',
        a: 'No. The converter is a web page that works in a modern browser, with no extension or app required.',
      },
    ],
  },
  'svg-compressor': {
    metaTitle: 'SVG Compressor - Optimize and Minify SVG Free',
    metaDescription:
      'Compress SVG files online for free. Strip editor metadata, comments and whitespace, and round bulky coordinates to shrink your vector files. Runs in the browser.',
    h1: 'SVG compressor',
    lead: [
      'Vector files exported from design tools carry a lot of hidden weight. This compressor cleans that out and hands back a lighter SVG that renders exactly the same.',
      'The optimization runs locally, so your markup is never uploaded.',
    ],
    sections: [
      {
        h2: 'What gets removed',
        p: [
          'Editor comments, metadata blocks and unused namespaces are stripped, since browsers ignore them anyway. Extra whitespace between tags is collapsed.',
          'Long coordinate numbers are rounded to a sensible precision, which alone can cut a noticeable share of the file size on detailed paths.',
        ],
      },
      {
        h2: 'How to use it',
        p: [
          'Drop in an SVG and the cleaned version appears next to the original with the size saving shown as a percentage.',
          'Download the optimized file, or paste the result into your codebase. The visual output stays identical to the source.',
        ],
      },
      {
        h2: 'Why smaller SVGs matter',
        p: [
          'On the web, every kilobyte of markup is parsed on the main thread, so trimmer icons and illustrations help a page become interactive sooner.',
          'Lean SVGs also read better when they live inline in your components, keeping your source files easier to scan and maintain.',
        ],
      },
    ],
    faq: [
      {
        q: 'Will compression change how the SVG looks?',
        a: 'No. Only data that does not affect rendering is removed, and coordinates are rounded within a safe precision.',
      },
      {
        q: 'Can it break my animations or scripts?',
        a: 'Inline styles and IDs are preserved, so most animations survive. Always keep your original file as a backup before replacing it.',
      },
      {
        q: 'How much smaller will my file be?',
        a: 'It depends on the source. Files exported from design apps often shrink by a third or more, while already tidy SVGs change very little.',
      },
      {
        q: 'Does it work on hand written SVG?',
        a: 'Yes, though a carefully authored SVG has less to remove, so the savings are usually modest.',
      },
    ],
  },
  'png-compressor': {
    metaTitle: 'PNG Compressor - Reduce PNG File Size Free',
    metaDescription:
      'Compress PNG images online for free. Shrink file size with an adjustable quality slider while keeping transparency. Everything runs locally in your browser.',
    h1: 'PNG compressor',
    lead: [
      'Large PNG files slow pages down and fill up storage. This compressor reduces the size while letting you decide how much quality to trade for weight.',
      'The image is processed on your device, so it is never sent anywhere.',
    ],
    sections: [
      {
        h2: 'How compression works here',
        p: [
          'A quality slider controls the balance between size and fidelity. Higher settings stay close to the original, while lower settings reduce the color palette to squeeze the file harder.',
          'Transparency is preserved throughout, so logos and cut out graphics keep their clean edges.',
        ],
      },
      {
        h2: 'How to use it',
        p: [
          'Drop in a PNG, adjust the quality if you want, and watch the size saving update. The preview lets you check that the result still looks right.',
          'When you are happy, download the smaller PNG. You can try a different quality without reloading the page.',
        ],
      },
      {
        h2: 'Choosing the right setting',
        p: [
          'Flat graphics and screenshots tolerate a big color reduction with no visible change, so push the slider down and enjoy the savings.',
          'Detailed images with soft gradients need a gentler touch. Nudge the quality up until banding disappears, then stop.',
        ],
      },
    ],
    faq: [
      {
        q: 'Does it keep transparency?',
        a: 'Yes. The alpha channel is preserved, so transparent backgrounds stay transparent.',
      },
      {
        q: 'Why is my compressed file sometimes larger?',
        a: 'Photographic PNGs with millions of colors can resist compression. For those, a JPG or WebP is usually a better target format.',
      },
      {
        q: 'Is quality loss reversible?',
        a: 'No, compression discards data to save space. Keep the original if you might need full quality later.',
      },
      {
        q: 'How low can I push the quality?',
        a: 'As low as the preview still looks acceptable to you. There is no penalty for experimenting, so find the smallest size you are happy with.',
      },
    ],
  },
  'jpg-compressor': {
    metaTitle: 'JPG Compressor - Reduce JPEG File Size Free',
    metaDescription:
      'Compress JPG and JPEG photos online for free. Use a quality slider to balance size and clarity. Runs in your browser with no upload and no limits.',
    h1: 'JPG compressor',
    lead: [
      'Photos straight from a camera or phone are heavier than the web needs. This compressor trims a JPG down to a size that loads fast while still looking good.',
      'Processing happens locally, so your photos stay on your device.',
    ],
    sections: [
      {
        h2: 'Finding the right balance',
        p: [
          'JPG is a lossy format, which means smaller files trade away a little detail. The quality slider puts that trade in your hands.',
          'For most web images a mid to high setting removes weight you will never notice, while keeping edges and skin tones smooth.',
        ],
      },
      {
        h2: 'How to use it',
        p: [
          'Drop in a JPG and set the quality. The size saving and preview update so you can judge the result before saving.',
          'Download the lighter JPG when it looks right. Adjust and re-run as often as you like at no cost.',
        ],
      },
      {
        h2: 'Where the savings come from',
        p: [
          'JPG discards fine detail that the eye barely registers, especially in busy textures like foliage or gravel. Those areas shrink the most.',
          'Flat regions such as skies compress well too, though pushing too far can introduce visible blocks, so watch the preview as you go.',
        ],
      },
    ],
    faq: [
      {
        q: 'How small should I go?',
        a: 'For web use, aim for the lowest quality that still looks clean on your screen. Around three quarters quality is a common sweet spot.',
      },
      {
        q: 'Will compressing twice hurt the image?',
        a: 'Repeated lossy saves add up, so compress from the original once rather than re-compressing an already compressed file.',
      },
      {
        q: 'Does it strip photo metadata?',
        a: 'Re-encoding drops most embedded data such as camera info, which also helps privacy and shaves a little size.',
      },
      {
        q: 'Can I compress a whole album?',
        a: 'This tool works one image at a time so you can tune each result, which suits the photos that matter most.',
      },
    ],
  },
};
