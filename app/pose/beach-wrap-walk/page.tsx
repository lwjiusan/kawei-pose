import PoseDetail, { type Pose } from "../../components/PoseDetail";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "提裙踩浪向前走｜咔位",
  description: "海边女生单人姿势：提裙踩浪向前走，附摆姿与手机构图要点。",
  openGraph: { title: "提裙踩浪向前走｜咔位", description: "海边旅行拍照姿势与构图参考", images: ["/images/beach-wrap-walk.webp"] },
  twitter: { card: "summary_large_image", title: "提裙踩浪向前走｜咔位", description: "海边旅行拍照姿势与构图参考", images: ["/images/beach-wrap-walk.webp"] },
};

const pose: Pose = {
  title: "提裙踩浪向前走",
  subtitle: "边走边看脚下，抓住自然笑起来的瞬间。",
  image: "/images/beach-wrap-walk.webp",
  position: "left",
  callout: "身体沿左侧三分线移动",
  modelTips: ["沿海浪边慢慢向前走，步子不要太大", "低头自然笑，一只手轻提裙摆", "另一只手拿墨镜放松垂下，肩膀打开"],
  cameraTips: ["镜头略低于腰部，人物放在中央偏左", "距离约 4–5 米，使用 1× 连拍", "在前脚落地瞬间按快门，保持海平线水平"],
};

export default function Page() { return <PoseDetail pose={pose} />; }
