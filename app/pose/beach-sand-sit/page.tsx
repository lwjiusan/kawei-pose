import PoseDetail, { type Pose } from "../../components/PoseDetail";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "浪边曲腿侧坐｜咔位",
  description: "海边女生单人姿势：浪边曲腿侧坐，附摆姿与手机构图要点。",
  openGraph: { title: "浪边曲腿侧坐｜咔位", description: "海边旅行拍照姿势与构图参考", images: ["/images/beach-sand-sit.webp"] },
  twitter: { card: "summary_large_image", title: "浪边曲腿侧坐｜咔位", description: "海边旅行拍照姿势与构图参考", images: ["/images/beach-sand-sit.webp"] },
};

const pose: Pose = {
  title: "浪边曲腿侧坐",
  subtitle: "一高一低的腿部线条，让坐姿松弛又有气场。",
  image: "/images/beach-sand-sit.webp",
  position: "right",
  callout: "眼睛落在右上交点",
  modelTips: ["侧坐在湿沙上，一条腿屈起一条腿向前伸", "一只手撑住身体，另一只手轻轻拢头发", "肩膀转向镜头，下巴稍收直视镜头"],
  cameraTips: ["人物放在画面右侧，左侧保留海浪", "手机降到膝盖高度，距离约 3 米", "使用 1×，让伸出的腿朝画面对角线"],
};

export default function Page() { return <PoseDetail pose={pose} />; }
