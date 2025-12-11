// compress.js
const imagemin = require('imagemin');
const mozjpeg = require('imagemin-mozjpeg');
const pngquant = require('imagemin-pngquant');
const svgo = require('imagemin-svgo');
const webp = require('imagemin-webp');

(async () => {
  const files = await imagemin(['assets/**/*.{jpg,jpeg,png,svg,webp}'], {
    destination: 'assets-compressed',
    plugins: [
      mozjpeg({ quality: 75 }),
      pngquant({ quality: [0.6, 0.8] }),
      svgo(),
      webp({ quality: 75 })
    ]
  });

  console.log(`✅ ${files.length} images compressed`);
})();
