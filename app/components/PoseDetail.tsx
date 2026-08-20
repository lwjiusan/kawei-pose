"use client";

import { useState } from "react";

export type Pose = {
  title: string;
  subtitle: string;
  image: string;
  position: string;
  callout: string;
  modelTips: string[];
  cameraTips: string[];
};

export default function PoseDetail({ pose }: { pose: Pose }) {
  const [guide, setGuide] = useState(false);
  const [shooting, setShooting] = useState(false);
  const [notice, setNotice] = useState("");

  async function sharePose() {
    try {
      if (navigator.share) await navigator.share({ title: `咔位｜${pose.title}`, text: "这个姿势我们旅行时照着拍", url: window.location.href });
      else {
        await navigator.clipboard.writeText(window.location.href);
        setNotice("链接已复制");
      }
    } catch { /* User cancelled the native share sheet. */ }
  }

  function requireLogin() {
    setNotice("登录功能将在下一阶段开放");
    window.setTimeout(() => setNotice(""), 2200);
  }

  function goBack() {
    if (document.referrer.startsWith(window.location.origin)) window.history.back();
    else window.location.href = "/scene/beach";
  }

  return (
    <main className="detail-shell">
      <header className="detail-topbar">
        <button type="button" className="icon-button" onClick={goBack} aria-label="返回海边姿势">‹</button>
        <span className="detail-brand">咔位</span>
        <div className="detail-actions">
          <button className="icon-button" type="button" onClick={requireLogin} aria-label="收藏姿势"><HeartIcon /></button>
          <button className="icon-button" type="button" onClick={sharePose} aria-label="分享姿势"><ShareIcon /></button>
        </div>
      </header>

      <section className="detail-intro">
        <h1>{pose.title}</h1>
      </section>

      <section className="reference-card" aria-label={guide ? "九宫格构图教学图" : "旅行博主示范成片"}>
        <img src={pose.image} alt={pose.title} />
        {guide && <TeachingOverlay position={pose.position} callout={pose.callout} />}
      </section>

      <div className="view-switch" role="tablist" aria-label="参考图模式">
        <button role="tab" aria-selected={!guide} className={!guide ? "active" : ""} onClick={() => setGuide(false)} type="button">漂亮成片</button>
        <button role="tab" aria-selected={guide} className={guide ? "active" : ""} onClick={() => setGuide(true)} type="button">九宫格教学</button>
      </div>
      <section className="tip-section">
        <div className="tip-card model-tips">
          <div className="tip-card-title"><span>给被拍的人</span><strong>怎么摆</strong></div>
          <ol>{pose.modelTips.map((tip) => <li key={tip}>{tip}</li>)}</ol>
        </div>
        <div className="tip-card camera-tips">
          <div className="tip-card-title"><span>给拍照的人</span><strong>怎么拍</strong></div>
          <ol>{pose.cameraTips.map((tip) => <li key={tip}>{tip}</li>)}</ol>
        </div>
      </section>

      <div className="privacy-note"><ShieldIcon /><p><strong>你的照片只留在系统相册</strong><br />咔位不会读取或上传你拍摄的照片。</p></div>
      <button className="shoot-button" type="button" onClick={() => setShooting(true)}>准备拍摄 <span>→</span></button>

      {shooting && (
        <div className="shoot-mode" role="dialog" aria-modal="true" aria-label="拍摄参考模式">
          <div className="shoot-mode-image"><img src={pose.image} alt={pose.title} /><TeachingOverlay position={pose.position} callout={pose.callout} /></div>
          <div className="shoot-mode-copy"><span>保持这个页面</span><h2>记住动作，<br />手动切换系统相机</h2><p>拍完切回来，仍会停在当前姿势。</p><button type="button" onClick={() => setShooting(false)}>我记住了</button></div>
        </div>
      )}
      {notice && <div className="toast" role="status">{notice}</div>}
    </main>
  );
}

function TeachingOverlay({ position, callout }: { position: string; callout: string }) {
  return (
    <div className="teaching-overlay" aria-hidden="true">
      <i className="grid-v one" /><i className="grid-v two" /><i className="grid-h one" /><i className="grid-h two" />
      <div className={`position-callout ${position}`}>{callout}<span>↗</span></div>
      <div className="camera-data"><span>腰部机位</span><span>4–5m</span><span>1×</span><span>水平</span></div>
    </div>
  );
}

function HeartIcon() { return <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.8 5.8c-2.7-2.7-6.7-1.4-8.8 1.1-2.1-2.5-6.1-3.8-8.8-1.1-3 3-.6 8.1 2.1 10.5 1.9 1.7 4.2 3.2 6.7 4.7 2.5-1.5 4.8-3 6.7-4.7 2.7-2.4 5.1-7.5 2.1-10.5Z" /></svg>; }
function ShareIcon() { return <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="18" cy="5" r="2.5" /><circle cx="6" cy="12" r="2.5" /><circle cx="18" cy="19" r="2.5" /><path d="m8.2 10.8 7.6-4.5M8.2 13.2l7.6 4.5" /></svg>; }
function ShieldIcon() { return <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3 5.5 5.8v5.3c0 4.2 2.6 7.8 6.5 9.9 3.9-2.1 6.5-5.7 6.5-9.9V5.8L12 3Z" /><path d="m9.2 11.8 1.8 1.8 3.9-4" /></svg>; }
