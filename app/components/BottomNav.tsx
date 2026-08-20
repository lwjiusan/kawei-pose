import Link from "next/link";

type Tab = "scenes" | "favorites" | "me";

export default function BottomNav({ active }: { active: Tab }) {
  return (
    <nav className="bottom-nav" aria-label="主导航">
      <Link href="/?all=1" className={active === "scenes" ? "active" : ""} aria-current={active === "scenes" ? "page" : undefined}><HomeIcon /><span>场景</span></Link>
      <Link href="/favorites" className={active === "favorites" ? "active" : ""} aria-current={active === "favorites" ? "page" : undefined}><HeartIcon /><span>收藏</span></Link>
      <Link href="/me" className={active === "me" ? "active" : ""} aria-current={active === "me" ? "page" : undefined}><ProfileIcon /><span>我的</span></Link>
    </nav>
  );
}

function HomeIcon() { return <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m3.5 10.8 8.5-7 8.5 7v8.6a1.6 1.6 0 0 1-1.6 1.6H5.1a1.6 1.6 0 0 1-1.6-1.6Z" /><path d="M9 21v-6h6v6" /></svg>; }
function HeartIcon() { return <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.8 5.8c-2.7-2.7-6.7-1.4-8.8 1.1-2.1-2.5-6.1-3.8-8.8-1.1-3 3-.6 8.1 2.1 10.5 1.9 1.7 4.2 3.2 6.7 4.7 2.5-1.5 4.8-3 6.7-4.7 2.7-2.4 5.1-7.5 2.1-10.5Z" /></svg>; }
function ProfileIcon() { return <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="8" r="3.5" /><path d="M5.5 20c.5-4 2.6-6 6.5-6s6 2 6.5 6" /></svg>; }
