import PoseDetail, { type Pose } from "../../components/PoseDetail";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "抬手遮阳迎海风｜咔位",
  description: "海边女生单人姿势：抬手遮阳迎海风，附摆姿与手机构图要点。",
  openGraph: { title: "抬手遮阳迎海风｜咔位", description: "海边旅行拍照姿势与构图参考", images: ["/images/beach-shade-smile.webp"] },
  twitter: { card: "summary_large_image", title: "抬手遮阳迎海风｜咔位", description: "海边旅行拍照姿势与构图参考", images: ["/images/beach-shade-smile.webp"] },
};

const pose: Pose = {
  title: "抬手遮阳迎海风",
  subtitle: "用手和海风制造动作，站着拍也不会显得僵硬。",
  image: "/images/beach-shade-smile.webp",
  position: "left",
  callout: "脸靠近左上交点",
  modelTips: ["身体侧转约 30°，重心放在后脚", "靠镜头一侧的手抬到眉骨前挡光", "微微歪头自然笑，另一只手放松下垂"],
  cameraTips: ["人物放在左侧三分线，右侧保留海面", "手机保持胸口高度，距离约 3–4 米", "使用 1× 连拍，避免手掌遮住眼睛"],
};

export default function Page() { return <PoseDetail pose={pose} />; }
