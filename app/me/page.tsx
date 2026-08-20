import BottomNav from "../components/BottomNav";
import LoginPanel from "../components/LoginPanel";

export default function MePage() {
  return (
    <main className="app-shell utility-shell">
      <header className="utility-header"><p className="eyebrow">MY KAWEI</p><h1>我的</h1></header>
      <LoginPanel title="登录咔位" body="保存收藏、填写昵称，并在后续收到新场景与姿势更新。" />
      <BottomNav active="me" />
    </main>
  );
}
