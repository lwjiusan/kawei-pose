"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import BottomNav from "../../components/BottomNav";

const subjects = ["女生单人", "情侣", "男生单人"] as const;
const poses = [
  { slug: "beach-youth", title: "迎着海风回头走", image: "/images/beach-youth.webp" },
  { slug: "beach-fashion", title: "落日栏杆轻倚", image: "/images/beach-fashion.webp" },
  { slug: "beach-shade-smile", title: "抬手遮阳迎海风", image: "/images/beach-shade-smile.webp" },
  { slug: "beach-sand-sit", title: "浪边曲腿侧坐", image: "/images/beach-sand-sit.webp" },
  { slug: "beach-wrap-walk", title: "提裙踩浪向前走", image: "/images/beach-wrap-walk.webp" },
  { slug: "beach-rock-fashion", title: "礁石旁抬手拢发", image: "/images/beach-rock-fashion.webp" },
];

export default function BeachScene() {
  const [subject, setSubject] = useState<(typeof subjects)[number]>("女生单人");

  useEffect(() => {
    window.localStorage.setItem("kawei-last-scene", "beach");
    window.sessionStorage.setItem("kawei-session-started", "1");
    const saved = window.localStorage.getItem("kawei-subject");
    if (subjects.includes(saved as (typeof subjects)[number])) setSubject(saved as (typeof subjects)[number]);
    const savedScroll = Number(window.sessionStorage.getItem("kawei-beach-scroll") || 0);
    if (savedScroll > 0) requestAnimationFrame(() => window.scrollTo({ top: savedScroll }));
  }, []);

  function chooseSubject(next: (typeof subjects)[number]) {
    setSubject(next);
    window.localStorage.setItem("kawei-subject", next);
    window.sessionStorage.setItem("kawei-beach-scroll", "0");
  }

  function rememberPosition() {
    window.sessionStorage.setItem("kawei-beach-scroll", String(window.scrollY));
  }

  return (
    <main className="app-shell scene-shell">
      <header className="scene-topbar">
        <Link className="plain-back" href="/?all=1" aria-label="返回全部场景">‹</Link>
        <strong>海边</strong>
        <span aria-hidden="true" />
      </header>

      <div className="scene-banner beach-banner" role="img" aria-label="蓝天、沙滩与海岸" />

      <section className="scene-content">
        <div className="subject-tabs sticky-subjects" role="tablist" aria-label="拍摄对象">
          {subjects.map((item) => (
            <button key={item} type="button" role="tab" aria-selected={subject === item} className={subject === item ? "selected" : ""} onClick={() => chooseSubject(item)}>{item}</button>
          ))}
        </div>

        <p className="ai-disclosure scene-disclosure">本页示范图片均由 AI 生成，仅用于姿势与构图参考。</p>

        {subject === "女生单人" ? (
          <div className="pose-grid compact-grid">
            {poses.map((pose) => (
              <Link className="pose-card" href={`/pose/${pose.slug}`} key={pose.slug} onClick={rememberPosition}>
                <div className="pose-image-wrap"><img src={pose.image} alt={pose.title} /></div>
                <div className="pose-card-copy"><h3>{pose.title}</h3></div>
              </Link>
            ))}
          </div>
        ) : (
          <div className="empty-state compact-empty"><span>即将上线</span><h3>{subject}姿势正在准备</h3><p>下一批仍会保持旅行博主成片质感。</p></div>
        )}
      </section>

      <BottomNav active="scenes" />
    </main>
  );
}
