"use client";

import Link from "next/link";
import { useEffect } from "react";
import BottomNav from "./components/BottomNav";

export default function Home() {
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const sessionStarted = window.sessionStorage.getItem("kawei-session-started");
    const lastScene = window.localStorage.getItem("kawei-last-scene");

    if (!sessionStarted) {
      window.sessionStorage.setItem("kawei-session-started", "1");
      if (!params.has("all") && lastScene === "beach") window.location.replace("/scene/beach");
    }
  }, []);

  return (
    <main className="app-shell home-shell">
      <header className="topbar">
        <Link className="brand" href="/?all=1" aria-label="咔位首页"><span className="brand-mark" aria-hidden="true">K</span><span>咔位</span></Link>
        <Link className="round-button" href="/me" aria-label="打开个人中心"><ProfileIcon /></Link>
      </header>

      <section className="hero-copy home-hero">
        <p className="eyebrow">TRAVEL POSE GUIDE</p>
        <h1>找对姿势，<br />到哪都能出片。</h1>
      </section>

      <section className="scene-grid" aria-label="选择拍摄场景">
        <Link className="scene-card active beach-scene" href="/scene/beach" onClick={() => window.localStorage.setItem("kawei-last-scene", "beach")}>
          <span className="scene-name">海边</span><span className="scene-count">6 个姿势</span>
        </Link>
        <div className="scene-card sunset-scene is-disabled" aria-label="日落场景，即将上线">
          <span className="soon-badge">即将上线</span><span className="scene-name">日落</span><span className="scene-count">2 个姿势</span>
        </div>
        <div className="scene-card flower-scene is-disabled" aria-label="花海场景，即将上线">
          <span className="soon-badge">即将上线</span><span className="scene-name">花海</span><span className="scene-count">2 个姿势</span>
        </div>
      </section>

      <BottomNav active="scenes" />
    </main>
  );
}

function ProfileIcon() {
  return <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="8" r="3.5" /><path d="M5.5 20c.5-4 2.6-6 6.5-6s6 2 6.5 6" /></svg>;
}
