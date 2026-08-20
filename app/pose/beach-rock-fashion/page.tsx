import PoseDetail, { type Pose } from "../../components/PoseDetail";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "礁石旁抬手拢发｜咔位",
  description: "海边女生单人姿势：礁石旁抬手拢发，附摆姿与手机构图要点。",
  openGraph: { title: "礁石旁抬手拢发｜咔位", description: "海边旅行拍照姿势与构图参考", images: ["/images/beach-rock-fashion.webp"] },
  twitter: { card: "summary_large_image", title: "礁石旁抬手拢发｜咔位", description: "海边旅行拍照姿势与构图参考", images: ["/images/beach-rock-fashion.webp"] },
};

const pose: Pose = {
  title: "礁石旁抬手拢发",
  subtitle: "借礁石制造层次，抬手动作让气场更完整。",
  image: "/images/beach-rock-fashion.webp",
  position: "right",
  callout: "头部靠近右上交点",
  modelTips: ["身体侧对镜头，胯部靠近礁石但不要压死", "一只手抬起拢住头发，手肘向外打开", "肩膀转回镜头，下巴稍收，后脚自然点地"],
  cameraTips: ["人物放在右侧三分线，礁石作为前景", "手机保持腰部高度，距离约 4 米", "使用 1×，从略低角度拍出腿部线条"],
};

export default function Page() { return <PoseDetail pose={pose} />; }
