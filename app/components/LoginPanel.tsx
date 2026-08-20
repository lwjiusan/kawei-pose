"use client";

import { useState } from "react";

export default function LoginPanel({ title, body }: { title: string; body: string }) {
  const [notice, setNotice] = useState("");
  return (
    <section className="login-panel">
      <span className="login-monogram" aria-hidden="true">K</span>
      <h2>{title}</h2>
      <p>{body}</p>
      <label htmlFor="login-email">邮箱</label>
      <input id="login-email" type="email" inputMode="email" placeholder="name@example.com" disabled />
      <button type="button" onClick={() => { setNotice("邮箱登录将在下一阶段开放"); window.setTimeout(() => setNotice(""), 2200); }}>获取邮箱验证码</button>
      <small>第一版先开放页面体验，暂不发送真实验证码。</small>
      {notice && <div className="toast" role="status">{notice}</div>}
    </section>
  );
}
