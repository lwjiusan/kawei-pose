import PoseDetail, { type Pose } from "../../components/PoseDetail";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "落日栏杆轻倚｜咔位",
  description: "海边女生单人姿势：落日栏杆轻倚，附摆姿与手机构图要点。",
  openGraph: { title: "落日栏杆轻倚｜咔位", description: "海边旅行拍照姿势与构图参考", images: ["/images/beach-fashion.webp"] },
  twitter: { card: "summary_large_image", title: "落日栏杆轻倚｜咔位", description: "海边旅行拍照姿势与构图参考", images: ["/images/beach-fashion.webp"] },
};

const pose: Pose = {
  title: "落日栏杆轻倚",
  subtitle: "借栏杆放松身体，用眼神和线条拍出潮流气场。",
  image: "/images/beach-fashion.webp",
  position: "left",
  callout: "人物靠左三分线",
  modelTips: ["身体侧转约 45°，肩膀自然放松", "一只手扶栏杆，另一只手轻碰头发", "前脚向镜头伸出一点，下巴微微收住"],
  cameraTips: ["人物放在左侧，右边保留落日海面", "手机保持腰部高度，距离约 4–5 米", "使用 1×，曝光稍微降低保留天空颜色"],
};

export default function Page() { return <PoseDetail pose={pose} />; }
