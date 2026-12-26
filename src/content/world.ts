/**
 * 背景世界的「地点」定义。
 * 每个一级路由对应一段海边：阳光、浪花和游过的鱼，页面切换时镜头从一个地方移到下一个地方。
 */

export type WorldScene = {
  key: string;
  route: string;
  label: { zh: string; en: string };
  /** 循环播放的mp4；静态场景留空 */
  video?: string;
  /** 静态背景图，设置后不再播放视频 */
  image?: string;
  /** 视频首帧，视频加载前先铺上 */
  poster: string;
  /** 图片取景位置 */
  focus: string;
  /** 背景本身偏亮时，整幅压暗的强度（0-1，默认 0.34） */
  dim?: number;
  /** 场景自带的氛围动效 */
  effect?: "night" | "dusk" | "tide" | "deep" | "pond" | "coast";
  /** 前景装饰（透明图），浮在背景之上、正文之下 */
  accent?: string;
  /** 静态图也做极缓的横向漂移，让画面像镜头在呼吸一样移动 */
  drift?: boolean;
};

export const worldScenes: WorldScene[] = [
  {
    key: "sea",
    route: "/",
    label: { zh: "余霞成绮", en: "Dusk shore" },
    image: "/scenes/home-dusk.jpg",
    poster: "/scenes/home-dusk-poster.jpg",
    focus: "center 56%",
    dim: 0.2,
    effect: "dusk",
  },
  {
    key: "shine",
    route: "/about",
    label: { zh: "夕阳花海", en: "Sunset flower sea" },
    video: "/scenes/about-flowers.mp4",
    poster: "/scenes/about-flowers-poster.jpg",
    focus: "center 52%",
    dim: 0.4,
  },
  {
    key: "shore",
    route: "/projects",
    label: { zh: "万花筒", en: "Kaleidoscope" },
    video: "/scenes/projects-sasuke.mp4",
    poster: "/scenes/projects-sasuke-poster.jpg",
    focus: "0% 50%",
    dim: 0.24,
  },
  {
    key: "fish",
    route: "/life",
    label: { zh: "荷塘小憩", en: "Nap on the pond" },
    image: "/scenes/life-pond-water.jpg",
    poster: "/scenes/life-pond-water.jpg",
    accent: "/scenes/life-pond-leaf.webp",
    focus: "center 50%",
    dim: 0.27,
    effect: "pond",
    drift: true,
  },
  {
    key: "sunset",
    route: "/contact",
    label: { zh: "海阔天空", en: "Open sea, open sky" },
    image: "/scenes/contact-coast.jpg",
    poster: "/scenes/contact-coast.jpg",
    focus: "center 50%",
    dim: 0.34,
    effect: "coast",
    drift: true,
  },
];

export const sceneIndexByPath = (pathname: string) => {
  const normalized = pathname.replace(/\/$/, "") || "/";
  const exact = worldScenes.findIndex((scene) => scene.route === normalized);
  if (exact >= 0) return exact;
  const nested = worldScenes.findIndex(
    (scene) => scene.route !== "/" && normalized.startsWith(scene.route)
  );
  return nested >= 0 ? nested : 0;
};