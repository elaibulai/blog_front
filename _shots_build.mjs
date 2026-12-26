import sharp from "sharp";
import os from "node:os";
import path from "node:path";

const tmp = path.join(os.tmpdir(), "seaside");
const out = "C:/Users/m1537/Desktop/blog/blog_front/public/scenes";

// [源文件, 目标文件, 饱和度, 亮度]
const jobs = [
  ["1.jpg", "bay-bg.jpg", 0.94, 1.02],
  ["2.jpg", "reef-bg.jpg", 0.86, 0.99],
  ["3.jpg", "sand-bg.jpg", 0.78, 1.0],
  ["4.jpg", "harbor-bg.jpg", 0.9, 1.01],
  ["5.jpg", "sunset-bg.jpg", 0.72, 1.0],
];

for (const [src, dst, sat, bri] of jobs) {
  const info = await sharp(path.join(tmp, src))
    .resize(1920, 1080, { fit: "cover", position: "centre" })
    .modulate({ saturation: sat, brightness: bri })
    .jpeg({ quality: 80, mozjpeg: true })
    .toFile(path.join(out, dst));
  console.log(dst, Math.round(info.size / 1024) + "KB");
}