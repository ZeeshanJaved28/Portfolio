const sharp = require("sharp");
const size = 256;
const mask = Buffer.from(
  `<svg width="${size}" height="${size}"><circle cx="${size / 2}" cy="${size / 2}" r="${size / 2}"/></svg>`
);

sharp("crop-image-input.jpg")
  .resize(size, size, { fit: "cover" })
  .composite([{ input: mask, blend: "dest-in" }])
  .png()
  .toFile("public/zj-icon.png")
  .then(() => console.log("done"));