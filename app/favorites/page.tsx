import BottomNav from "../components/BottomNav";
import LoginPanel from "../components/LoginPanel";

export default function FavoritesPage() {
  return (
    <main className="app-shell utility-shell">
      <header className="utility-header"><p className="eyebrow">YOUR COLLECTION</p><h1>收藏</h1></header>
      <LoginPanel title="登录后收藏喜欢的姿势" body="换一部手机，也能继续查看你的旅行姿势清单。" />
      <BottomNav active="favorites" />
    </main>
  );
}
