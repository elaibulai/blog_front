import Construction from "@/modules/common/components/construction";

const copy = {
  code: "404 · Not Found",
  title: "这一页好像不存在",
  desc: "链接可能已经搬走了，或者我还没写出来。回到首页重新出发吧。",
  back: "回到首页",
};

export default function NotFound() {
  return <Construction {...copy} />;
}
