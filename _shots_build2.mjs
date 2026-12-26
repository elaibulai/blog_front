import sharp from "sharp";
import os from "node:os";
import path from "node:path";
const src = path.join(os.tmpdir(), "seaside", "2b.jpg");
const info = await sharp(src).resize(1920,1080,{fit:"cover"}).modulate({saturation:0.95,brightness:1.01}).jpeg({quality:80,mozjpeg:true}).toFile("C:/Users/m1537/Desktop/blog/blog_front/public/scenes/reef-bg.jpg");
console.log("reef-bg.jpg", Math.round(info.size/1024)+"KB");
