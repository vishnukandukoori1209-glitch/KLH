import { useState, useEffect, useRef, useCallback } from "react";

// ── Global Styles ─────────────────────────────────────────────────────────────
const GlobalStyles = () => (
  <style>{`
    @import url('https://fonts.googleapis.com/css2?family=Clash+Display:wght@400;500;600;700&family=Syne:wght@400;500;600;700;800&family=DM+Sans:ital,wght@0,300;0,400;0,500;1,300&display=swap');

    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

    :root {
      --bg: #080c14;
      --bg2: #0d1321;
      --surface: rgba(255,255,255,0.04);
      --surface2: rgba(255,255,255,0.07);
      --border: rgba(255,255,255,0.08);
      --border2: rgba(255,255,255,0.14);
      --teal: #00d4aa;
      --teal2: #00ffcc;
      --gold: #ffd166;
      --rose: #ff6b9d;
      --blue: #4fc3f7;
      --text: #e8edf5;
      --text2: #8a97b0;
      --text3: #4a5568;
      --radius: 16px;
      --radius2: 24px;
      --shadow: 0 8px 32px rgba(0,0,0,0.4);
      --glow: 0 0 40px rgba(0,212,170,0.15);
    }
    html { scroll-behavior: smooth; }
    body {
      font-family: 'DM Sans', sans-serif;
      background: var(--bg);
      color: var(--text);
      min-height: 100vh;
      overflow-x: hidden;
    }
    h1,h2,h3,h4,h5 { font-family: 'Syne', sans-serif; }
    .display { font-family: 'Clash Display', sans-serif; }
    ::-webkit-scrollbar { width: 6px; }
    ::-webkit-scrollbar-track { background: var(--bg2); }
    ::-webkit-scrollbar-thumb { background: rgba(0,212,170,0.3); border-radius: 3px; }

    .glass {
      background: rgba(255,255,255,0.04);
      backdrop-filter: blur(20px);
      -webkit-backdrop-filter: blur(20px);
      border: 1px solid var(--border);
      border-radius: var(--radius2);
    }
    .glass-sm {
      background: rgba(255,255,255,0.05);
      backdrop-filter: blur(12px);
      border: 1px solid var(--border);
      border-radius: var(--radius);
    }

    .btn-primary {
      background: linear-gradient(135deg, var(--teal), #00a884);
      color: #000;
      font-family: 'Syne', sans-serif;
      font-weight: 700;
      font-size: 14px;
      padding: 12px 24px;
      border: none;
      border-radius: 12px;
      cursor: pointer;
      transition: all 0.3s ease;
      letter-spacing: 0.5px;
      display: inline-flex; align-items: center; gap: 8px;
    }
    .btn-primary:hover { transform: translateY(-2px); box-shadow: 0 8px 24px rgba(0,212,170,0.4); }
    .btn-primary:disabled { opacity: 0.5; cursor: not-allowed; transform: none; }

    .btn-ghost {
      background: var(--surface);
      color: var(--text2);
      font-family: 'Syne', sans-serif;
      font-weight: 600;
      font-size: 13px;
      padding: 10px 20px;
      border: 1px solid var(--border2);
      border-radius: 10px;
      cursor: pointer;
      transition: all 0.25s ease;
      display: inline-flex; align-items: center; gap: 8px;
    }
    .btn-ghost:hover { background: var(--surface2); color: var(--text); border-color: var(--teal); }

    .btn-outline {
      background: transparent;
      color: var(--teal2);
      font-family: 'Syne', sans-serif;
      font-weight: 700;
      font-size: 14px;
      padding: 12px 28px;
      border: 1.5px solid rgba(0,212,170,0.5);
      border-radius: 12px;
      cursor: pointer;
      transition: all 0.3s ease;
      letter-spacing: 0.5px;
      display: inline-flex; align-items: center; gap: 8px;
    }
    .btn-outline:hover { background: rgba(0,212,170,0.08); border-color: var(--teal2); box-shadow: 0 0 20px rgba(0,212,170,0.2); }

    .input {
      background: rgba(255,255,255,0.05);
      border: 1px solid var(--border2);
      border-radius: 12px;
      color: var(--text);
      font-family: 'DM Sans', sans-serif;
      font-size: 14px;
      padding: 12px 16px;
      width: 100%;
      outline: none;
      transition: border-color 0.2s, box-shadow 0.2s;
    }
    .input:focus { border-color: var(--teal); box-shadow: 0 0 0 3px rgba(0,212,170,0.12); }
    .input::placeholder { color: var(--text3); }
    select.input option { background: #1a2035; }
    textarea.input { resize: vertical; min-height: 80px; }

    .label {
      font-family: 'Syne', sans-serif;
      font-size: 12px;
      font-weight: 600;
      color: var(--text2);
      letter-spacing: 0.8px;
      text-transform: uppercase;
      margin-bottom: 8px;
      display: block;
    }

    .chip {
      display: inline-flex; align-items: center; gap: 6px;
      background: rgba(0,212,170,0.1);
      border: 1px solid rgba(0,212,170,0.25);
      color: var(--teal2);
      font-size: 12px; font-weight: 500;
      padding: 5px 12px; border-radius: 100px;
    }

    @keyframes fadeUp { from { opacity:0; transform:translateY(20px); } to { opacity:1; transform:translateY(0); } }
    @keyframes fadeIn { from { opacity:0; } to { opacity:1; } }
    @keyframes fadeDown { from { opacity:0; transform:translateY(-20px); } to { opacity:1; transform:translateY(0); } }
    @keyframes pulse { 0%,100%{opacity:1;} 50%{opacity:0.5;} }
    @keyframes spin { to { transform: rotate(360deg); } }
    @keyframes float { 0%,100%{transform:translateY(0);} 50%{transform:translateY(-8px);} }
    @keyframes orbMove { 0%{transform:translate(0,0) scale(1);} 33%{transform:translate(30px,-20px) scale(1.05);} 66%{transform:translate(-20px,30px) scale(0.95);} 100%{transform:translate(0,0) scale(1);} }
    @keyframes notification { 0%{transform:translateX(120%);opacity:0;} 10%{transform:translateX(0);opacity:1;} 85%{transform:translateX(0);opacity:1;} 100%{transform:translateX(120%);opacity:0;} }
    @keyframes typing { 0%,60%,100%{transform:translateY(0);} 30%{transform:translateY(-6px);} }
    @keyframes shimmer { 0%{background-position:-1000px 0;} 100%{background-position:1000px 0;} }
    @keyframes scaleIn { from{opacity:0;transform:scale(0.92);} to{opacity:1;transform:scale(1);} }
    @keyframes glowPulse { 0%,100%{opacity:0.6;} 50%{opacity:1;} }
    @keyframes borderFlow {
      0% { background-position: 0% 50%; }
      50% { background-position: 100% 50%; }
      100% { background-position: 0% 50%; }
    }
    @keyframes slideRight { from{opacity:0;transform:translateX(-30px);} to{opacity:1;transform:translateX(0);} }
    @keyframes countUp { from{opacity:0;transform:translateY(10px);} to{opacity:1;transform:translateY(0);} }

    .skeleton {
      background: linear-gradient(90deg, rgba(255,255,255,0.05) 25%, rgba(255,255,255,0.1) 50%, rgba(255,255,255,0.05) 75%);
      background-size: 1000px 100%;
      animation: shimmer 1.5s infinite;
      border-radius: 8px;
    }

    .nav {
      position: fixed; top:0; left:0; right:0; z-index:100;
      background: rgba(8,12,20,0.85);
      backdrop-filter: blur(24px);
      border-bottom: 1px solid var(--border);
      height: 64px;
      display: flex; align-items: center;
      padding: 0 32px; gap: 0;
    }
    .nav-logo {
      font-family: 'Clash Display', sans-serif;
      font-size: 22px; font-weight: 700;
      background: linear-gradient(135deg, var(--teal2), var(--blue));
      -webkit-background-clip: text; -webkit-text-fill-color: transparent;
      letter-spacing: -0.5px; cursor: pointer;
    }
    .nav-right { margin-left: auto; display: flex; align-items: center; gap: 12px; }

    .sidebar {
      position: fixed; left:0; top:64px; bottom:0; width:220px;
      background: rgba(8,12,20,0.9);
      border-right: 1px solid var(--border);
      padding: 24px 12px;
      display: flex; flex-direction: column; gap: 4px;
      z-index: 50;
    }
    .sidebar-item {
      display: flex; align-items: center; gap: 12px;
      padding: 10px 14px; border-radius: 10px;
      cursor: pointer; transition: all 0.2s;
      font-size: 14px; font-weight: 500;
      color: var(--text2);
      border: none; background: none; width: 100%; text-align: left;
    }
    .sidebar-item:hover { background: var(--surface); color: var(--text); }
    .sidebar-item.active { background: rgba(0,212,170,0.12); color: var(--teal2); border-left: 2px solid var(--teal); }
    .sidebar-section {
      font-family: 'Syne', sans-serif;
      font-size: 10px; font-weight: 700;
      color: var(--text3);
      letter-spacing: 1.2px; text-transform: uppercase;
      padding: 16px 14px 6px;
    }

    .main { margin-left: 220px; padding-top: 64px; min-height: 100vh; }
    .page { padding: 40px; max-width: 1200px; }

    .career-card {
      background: rgba(255,255,255,0.03);
      border: 1px solid var(--border);
      border-radius: 20px; padding: 28px;
      transition: all 0.3s ease;
      position: relative; overflow: hidden;
    }
    .career-card::before {
      content:''; position:absolute; inset:0;
      background: linear-gradient(135deg, rgba(0,212,170,0.04), transparent);
      opacity:0; transition: opacity 0.3s;
    }
    .career-card:hover { border-color: rgba(0,212,170,0.3); transform: translateY(-4px); box-shadow: var(--glow); }
    .career-card:hover::before { opacity:1; }

    .progress-bar { height:4px; background:var(--surface2); border-radius:2px; overflow:hidden; }
    .progress-fill { height:100%; background:linear-gradient(90deg,var(--teal),var(--teal2)); border-radius:2px; transition:width 1s ease; }

    .chatbot-trigger {
      position:fixed; bottom:28px; right:28px;
      width:56px; height:56px;
      background: linear-gradient(135deg, var(--teal), #00a884);
      border-radius:50%; border:none; cursor:pointer;
      display:flex; align-items:center; justify-content:center;
      box-shadow: 0 4px 24px rgba(0,212,170,0.5);
      z-index:999; transition:all 0.3s;
      animation: float 3s ease-in-out infinite;
    }
    .chatbot-trigger:hover { transform:scale(1.1) !important; animation:none; }

    .chatbot-window {
      position:fixed; bottom:96px; right:28px;
      width:360px; height:500px; z-index:998;
      display:flex; flex-direction:column;
      background: rgba(13,19,33,0.97);
      backdrop-filter: blur(24px);
      border:1px solid var(--border2); border-radius:20px; overflow:hidden;
      box-shadow: 0 24px 80px rgba(0,0,0,0.6);
      animation: fadeUp 0.3s ease;
    }
    .chat-header {
      padding:16px 20px;
      background: linear-gradient(135deg, rgba(0,212,170,0.15), rgba(79,195,247,0.1));
      border-bottom:1px solid var(--border);
      display:flex; align-items:center; gap:12px;
    }
    .chat-avatar { width:36px;height:36px; background:linear-gradient(135deg,var(--teal),var(--blue)); border-radius:50%; display:flex;align-items:center;justify-content:center; font-size:16px; }
    .chat-messages { flex:1; overflow-y:auto; padding:16px; display:flex; flex-direction:column; gap:12px; }
    .chat-msg { max-width:85%; font-size:13px; line-height:1.5; padding:10px 14px; border-radius:14px; }
    .chat-msg.bot { background:rgba(255,255,255,0.07); border:1px solid var(--border); align-self:flex-start; border-bottom-left-radius:4px; }
    .chat-msg.user { background:linear-gradient(135deg,rgba(0,212,170,0.2),rgba(0,212,170,0.1)); border:1px solid rgba(0,212,170,0.25); align-self:flex-end; border-bottom-right-radius:4px; }
    .chat-input-area { padding:12px; border-top:1px solid var(--border); display:flex; gap:8px; }
    .typing-dot { width:6px;height:6px; background:var(--teal); border-radius:50%; display:inline-block; animation:typing 1.2s ease-in-out infinite; }
    .typing-dot:nth-child(2){animation-delay:0.15s;} .typing-dot:nth-child(3){animation-delay:0.3s;}

    .notification {
      position:fixed; top:80px; right:20px; width:320px;
      background:rgba(13,19,33,0.97); border:1px solid var(--border2);
      border-radius:14px; padding:16px 20px; z-index:997;
      animation: notification 4s ease forwards;
      box-shadow:0 12px 40px rgba(0,0,0,0.5);
    }

    .badge { font-size:10px;font-weight:700; padding:3px 8px; border-radius:100px; font-family:'Syne',sans-serif; letter-spacing:0.5px; }
    .badge-teal { background:rgba(0,212,170,0.15);color:var(--teal2);border:1px solid rgba(0,212,170,0.25); }
    .badge-gold { background:rgba(255,209,102,0.15);color:var(--gold);border:1px solid rgba(255,209,102,0.25); }
    .badge-rose { background:rgba(255,107,157,0.15);color:var(--rose);border:1px solid rgba(255,107,157,0.25); }
    .badge-blue { background:rgba(79,195,247,0.15);color:var(--blue);border:1px solid rgba(79,195,247,0.25); }

    .section-title { font-family:'Clash Display',sans-serif; font-size:28px; font-weight:700; letter-spacing:-0.5px; margin-bottom:8px; }
    .section-sub { font-size:14px; color:var(--text2); margin-bottom:32px; }

    .step-indicator { display:flex; gap:8px; margin-bottom:32px; }
    .step-dot { width:8px;height:8px; border-radius:50%; background:var(--border2); transition:all 0.3s; }
    .step-dot.active { background:var(--teal); width:24px; border-radius:4px; }
    .step-dot.done { background:var(--teal); opacity:0.5; }

    .resource-card { background:var(--surface); border:1px solid var(--border); border-radius:14px; padding:20px; display:flex; gap:16px; align-items:flex-start; transition:all 0.25s; }
    .resource-card:hover { border-color:var(--border2); background:var(--surface2); }
    .resource-icon { width:44px;height:44px; border-radius:10px; display:flex;align-items:center;justify-content:center; font-size:20px; flex-shrink:0; }

    .avatar { width:80px;height:80px; border-radius:50%; background:linear-gradient(135deg,var(--teal),var(--blue)); display:flex;align-items:center;justify-content:center; font-size:32px; border:3px solid rgba(0,212,170,0.3); cursor:pointer; position:relative; overflow:hidden; }

    .resume-page { background:white; color:#1a1a1a; width:100%; max-width:750px; margin:0 auto; padding:48px; font-family:'DM Sans',sans-serif; border-radius:8px; box-shadow:0 20px 60px rgba(0,0,0,0.5); }
    .map-placeholder { background:linear-gradient(135deg,rgba(0,212,170,0.05),rgba(79,195,247,0.05)); border:1px solid var(--border); border-radius:16px; height:300px; display:flex; flex-direction:column; align-items:center; justify-content:center; gap:12px; position:relative; overflow:hidden; }

    .tabs { display:flex; gap:4px; background:var(--surface); border-radius:12px; padding:4px; margin-bottom:28px; }
    .tab { flex:1; padding:10px; border:none; background:none; color:var(--text2); font-family:'Syne',sans-serif; font-size:13px; font-weight:600; border-radius:9px; cursor:pointer; transition:all 0.2s; }
    .tab.active { background:rgba(0,212,170,0.15); color:var(--teal2); }

    .grid-2 { display:grid; grid-template-columns:1fr 1fr; gap:20px; }
    .grid-3 { display:grid; grid-template-columns:1fr 1fr 1fr; gap:16px; }

    /* ── Homepage Specific ─────────────────────────────── */
    .home-page { position:relative; min-height:100vh; overflow:hidden; background:#080c14; }

    .home-nav {
      position:fixed; top:0; left:0; right:0; z-index:100;
      display:flex; align-items:center; padding:0 48px; height:72px;
      background: rgba(8,12,20,0.7);
      backdrop-filter: blur(24px);
      border-bottom: 1px solid rgba(255,255,255,0.06);
    }

    .home-logo {
      font-family: 'Clash Display', sans-serif;
      font-size: 24px; font-weight: 700;
      background: linear-gradient(135deg, var(--teal2), var(--blue));
      -webkit-background-clip: text; -webkit-text-fill-color: transparent;
      letter-spacing: -0.5px;
    }

    .home-hero {
      position: relative; z-index: 10;
      display: flex; align-items: center;
      min-height: 100vh;
      padding: 0 48px;
      gap: 0;
    }

    .hero-left {
      flex: 1;
      max-width: 560px;
      animation: slideRight 0.8s ease both;
    }

    .hero-right {
      flex: 1;
      display: flex;
      align-items: center;
      justify-content: center;
      animation: fadeIn 1s ease 0.3s both;
    }

    .hero-badge {
      display: inline-flex; align-items: center; gap: 8px;
      background: rgba(0,212,170,0.08);
      border: 1px solid rgba(0,212,170,0.2);
      border-radius: 100px;
      padding: 6px 16px;
      font-size: 12px; font-weight: 600;
      color: var(--teal2);
      margin-bottom: 24px;
      font-family: 'Syne', sans-serif;
      letter-spacing: 0.5px;
    }

    .hero-title {
      font-family: 'Clash Display', sans-serif;
      font-size: clamp(40px, 5vw, 64px);
      font-weight: 700;
      line-height: 1.05;
      letter-spacing: -2px;
      margin-bottom: 24px;
      color: var(--text);
    }

    .hero-grad {
      background: linear-gradient(135deg, var(--teal2) 0%, var(--blue) 50%, #a78bfa 100%);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      background-size: 200% 200%;
      animation: borderFlow 4s ease infinite;
    }

    .hero-desc {
      font-size: 16px;
      color: var(--text2);
      line-height: 1.75;
      margin-bottom: 40px;
      max-width: 460px;
    }

    .hero-actions { display: flex; gap: 16px; flex-wrap: wrap; margin-bottom: 48px; }

    .hero-stats {
      display: flex; gap: 32px; flex-wrap: wrap;
      padding-top: 32px;
      border-top: 1px solid var(--border);
    }

    .hero-stat-num {
      font-family: 'Clash Display', sans-serif;
      font-size: 28px; font-weight: 700;
      color: var(--text);
      display: block;
    }

    .hero-stat-label {
      font-size: 12px; color: var(--text2);
      font-family: 'Syne', sans-serif;
      font-weight: 600;
    }

    /* Feature pills */
    .feature-strip {
      position: relative; z-index: 10;
      padding: 0 48px 80px;
      display: flex; gap: 16px; flex-wrap: wrap;
    }

    .feature-pill {
      display: flex; align-items: center; gap: 10px;
      background: var(--surface);
      border: 1px solid var(--border);
      border-radius: 12px;
      padding: 12px 20px;
      font-size: 13px; font-weight: 500;
      color: var(--text2);
      animation: fadeUp 0.5s ease both;
    }

    /* Auth modal */
    .modal-overlay {
      position: fixed; inset: 0; z-index: 1000;
      background: rgba(0,0,0,0.75);
      backdrop-filter: blur(12px);
      display: flex; align-items: center; justify-content: center;
      animation: fadeIn 0.2s ease;
    }

    .modal {
      background: rgba(13,19,33,0.98);
      border: 1px solid var(--border2);
      border-radius: 24px;
      padding: 40px;
      width: 100%; max-width: 440px;
      animation: scaleIn 0.3s ease;
      box-shadow: 0 40px 100px rgba(0,0,0,0.7);
    }

    .modal-tab-bar {
      display: flex; gap: 4px;
      background: rgba(255,255,255,0.04);
      border: 1px solid var(--border);
      border-radius: 12px;
      padding: 4px;
      margin-bottom: 32px;
    }

    .modal-tab {
      flex: 1; padding: 10px;
      font-family: 'Syne', sans-serif;
      font-size: 14px; font-weight: 700;
      border: none; background: none;
      color: var(--text2); border-radius: 9px;
      cursor: pointer; transition: all 0.2s;
    }
    .modal-tab.active { background: linear-gradient(135deg, var(--teal), #00a884); color: #000; }

    .social-btn {
      width: 100%; padding: 12px;
      background: rgba(255,255,255,0.05);
      border: 1px solid var(--border2);
      border-radius: 12px;
      color: var(--text);
      font-family: 'Syne', sans-serif;
      font-size: 13px; font-weight: 600;
      cursor: pointer; transition: all 0.2s;
      display: flex; align-items: center; justify-content: center; gap: 10px;
    }
    .social-btn:hover { background: rgba(255,255,255,0.08); border-color: var(--teal); }

    .divider {
      display: flex; align-items: center; gap: 12px;
      margin: 20px 0;
      color: var(--text3);
      font-size: 12px; font-family: 'Syne', sans-serif;
    }
    .divider::before, .divider::after { content:''; flex:1; height:1px; background:var(--border2); }

    /* Globe canvas */
    .globe-canvas { cursor: grab; display: block; }
    .globe-canvas:active { cursor: grabbing; }

    /* Animated grid bg */
    .grid-bg {
      position: fixed; inset: 0; z-index: 0; pointer-events: none;
      background-image:
        linear-gradient(rgba(255,255,255,0.025) 1px, transparent 1px),
        linear-gradient(90deg, rgba(255,255,255,0.025) 1px, transparent 1px);
      background-size: 60px 60px;
    }
    .grid-bg::after {
      content: '';
      position: absolute; inset: 0;
      background: radial-gradient(ellipse 60% 60% at 50% 50%, transparent 40%, var(--bg) 100%);
    }

    @media (max-width: 768px) {
      .sidebar { display:none; }
      .main { margin-left:0; }
      .grid-2, .grid-3 { grid-template-columns:1fr; }
      .page { padding:20px; }
      .home-hero { flex-direction: column; padding: 100px 24px 40px; }
      .hero-right { display: none; }
      .home-nav { padding: 0 24px; }
    }
  `}</style>
);

// ── SVG Icons ──────────────────────────────────────────────────────────────────
const Icon = ({ name, size = 18, color = "currentColor" }) => {
  const icons = {
    home: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9,22 9,12 15,12 15,22"/></svg>,
    user: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>,
    briefcase: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/></svg>,
    book: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20"/></svg>,
    map: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="3,6 9,3 15,6 21,3 21,18 15,21 9,18 3,21"/><line x1="9" y1="3" x2="9" y2="18"/><line x1="15" y1="6" x2="15" y2="21"/></svg>,
    file: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14,2 14,8 20,8"/></svg>,
    bell: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></svg>,
    chat: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m3 21 1.9-5.7a8.5 8.5 0 1 1 3.8 3.8z"/></svg>,
    send: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22,2 15,22 11,13 2,9 22,2"/></svg>,
    star: <svg width={size} height={size} viewBox="0 0 24 24" fill={color} stroke={color} strokeWidth="1"><polygon points="12,2 15.09,8.26 22,9.27 17,14.14 18.18,21.02 12,17.77 5.82,21.02 7,14.14 2,9.27 8.91,8.26 12,2"/></svg>,
    arrow: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12,5 19,12 12,19"/></svg>,
    arrowRight: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12,5 19,12 12,19"/></svg>,
    check: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="20,6 9,17 4,12"/></svg>,
    x: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>,
    plus: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>,
    trending: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="23,6 13.5,15.5 8.5,10.5 1,18"/><polyline points="17,6 23,6 23,12"/></svg>,
    download: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7,10 12,15 17,10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>,
    edit: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>,
    target: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/></svg>,
    zap: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="13,2 3,14 12,14 11,22 21,10 12,10 13,2"/></svg>,
    globe: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>,
    award: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="8" r="6"/><path d="M15.477 12.89L17 22l-5-3-5 3 1.523-9.11"/></svg>,
    settings: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>,
    pin: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>,
    linkedin: <svg width={size} height={size} viewBox="0 0 24 24" fill={color}><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/></svg>,
    github: <svg width={size} height={size} viewBox="0 0 24 24" fill={color}><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"/></svg>,
    google: <svg width={size} height={size} viewBox="0 0 24 24" fill="none"><path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/><path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/><path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/><path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/></svg>,
    shield: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>,
    eye: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12",