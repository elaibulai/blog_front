import type { Metadata } from "next";
import Template from "@/modules/home/templates/index";

export const metadata: Metadata = {
  title: {
    absolute: "林一舟 · 前端开发 / 个人博客",
  },
  description:
    "林一舟的个人博客：数字媒体技术在读，关注前端、交互与 3D 视觉。这里有我的文章、作品和日常。",
};

export default function Home() {
  return <Template />;
}