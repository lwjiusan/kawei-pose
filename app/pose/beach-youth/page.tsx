import PoseDetail, { type Pose } from "../../components/PoseDetail";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "迎着海风回头走｜咔位",
  description: "海边女生单人姿势：迎着海风回头走，附摆姿与手机构图要点。",
  openGraph: { title: "迎着海风回头走｜咔位", description: "海边旅行拍照姿势与构图参考", images: ["/images/beach-youth.webp"] },
  twitter: { card: "summary_large_image", title: "迎着海风回头走｜咔位", description: "海边旅行拍照姿势与构图参考", images: ["/images/beach-youth.webp"] },
};

const pose: Pose = {
  title: "迎着海风回头走",
  subtitle: "不用僵硬站着，边走边回头就有自然旅行感。",
  image: "/images/beach-youth.webp",
  position: "right",
  callout: "人物靠右三分线",
  modelTips: ["身体侧转约 45°，不要正对镜头", "前后脚自然交叉，慢慢往前走", "回头看镜头，手轻轻提住外套"],
  cameraTips: ["人物放在画面右侧三分线附近", "手机降到腰部，距离保持 4–5 米", "使用 1× 连拍，确保海平线保持水平"],
};

export default function Page() { return <PoseDetail pose={pose} />; }
