import { useState, useEffect, useRef } from "react";

// ─── Put your images in /public folder:
//     public/inverse_logo.jpg
//     public/background.jpg
const LOGO = "/inverse_logo.jpg";
const BG   = "/background.jpg";

const S = `
  @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap');

  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

  body, #root {
    font-family: 'Inter', sans-serif;
    background: #0a0a0a;
    color: #f0f0f0;
    min-height: 100vh;
  }

  /* ── APP SHELL ── */
  .app {
    min-height: 100vh;
    background-image: url(${BG});
    background-size: cover;
    background-position: center;
    background-attachment: fixed;
    position: relative;
  }
  .app::before {
    content: '';
    position: fixed; inset: 0;
    background: rgba(0,0,0,0.72);
    z-index: 0;
    pointer-events: none;
  }

  /* ── NAVBAR ── */
  .nav {
    position: sticky; top: 0; z-index: 100;
    height: 60px;
    background: rgba(0,0,0,0.85);
    border-bottom: 1px solid rgba(255,255,255,0.08);
    backdrop-filter: blur(12px);
    display: flex; align-items: center; justify-content: space-between;
    padding: 0 24px;
  }
  .nav-logo-img { height: 38px; width: auto; object-fit: contain; display: block; }
  .nav-links { display: flex; gap: 2px; }
  .nav-btn {
    padding: 6px 14px; border-radius: 7px; border: none;
    background: transparent; color: rgba(255,255,255,0.5);
    font-family: 'Inter', sans-serif; font-size: 14px;
    cursor: pointer; transition: all 0.15s;
  }
  .nav-btn:hover { background: rgba(255,255,255,0.07); color: #fff; }
  .nav-btn.active { background: rgba(255,255,255,0.1); color: #fff; font-weight: 500; }

  /* ── CARD ── */
  .card {
    background: rgba(18,18,18,0.88);
    border: 1px solid rgba(255,255,255,0.09);
    border-radius: 14px;
    padding: 20px;
    backdrop-filter: blur(8px);
  }
  .card-light {
    background: rgba(255,255,255,0.04);
    border: 1px solid rgba(255,255,255,0.07);
    border-radius: 14px;
    padding: 20px;
    backdrop-filter: blur(8px);
  }

  /* ── BUTTONS ── */
  .btn {
    display: inline-flex; align-items: center; gap: 6px;
    padding: 10px 20px; border-radius: 9px; border: none;
    font-family: 'Inter', sans-serif; font-size: 14px;
    font-weight: 500; cursor: pointer; transition: all 0.15s;
  }
  .btn-white  { background: #fff; color: #0a0a0a; }
  .btn-white:hover { background: #e8e8e8; }
  .btn-outline { background: transparent; border: 1px solid rgba(255,255,255,0.25); color: #fff; }
  .btn-outline:hover { background: rgba(255,255,255,0.07); border-color: rgba(255,255,255,0.45); }
  .btn-dim { background: rgba(255,255,255,0.08); color: #ddd; border: 1px solid rgba(255,255,255,0.1); }
  .btn-dim:hover { background: rgba(255,255,255,0.13); }
  .btn-danger { background: rgba(220,38,38,0.15); color: #f87171; border: 1px solid rgba(220,38,38,0.25); }
  .btn-success { background: rgba(22,163,74,0.15); color: #4ade80; border: 1px solid rgba(22,163,74,0.25); }
  .btn-success:hover { background: rgba(22,163,74,0.25); }
  .btn-lg { padding: 12px 28px; font-size: 15px; border-radius: 10px; }
  .btn-sm { padding: 6px 13px; font-size: 13px; border-radius: 7px; }
  .btn-full { width: 100%; justify-content: center; }

  /* ── INPUT ── */
  .input {
    width: 100%; padding: 10px 14px; border-radius: 9px;
    border: 1px solid rgba(255,255,255,0.12);
    background: rgba(255,255,255,0.06);
    font-family: 'Inter', sans-serif; font-size: 14px; color: #f0f0f0;
    outline: none; transition: border-color 0.15s;
  }
  .input:focus { border-color: rgba(255,255,255,0.35); }
  .input::placeholder { color: rgba(255,255,255,0.25); }
  .input option { background: #1a1a1a; color: #f0f0f0; }
  label { font-size: 13px; font-weight: 500; color: rgba(255,255,255,0.5); display: block; margin-bottom: 6px; }

  /* ── BADGE ── */
  .badge {
    display: inline-flex; align-items: center; gap: 4px;
    padding: 3px 9px; border-radius: 20px; font-size: 12px; font-weight: 500;
  }
  .badge-white  { background: rgba(255,255,255,0.1);  color: rgba(255,255,255,0.8); border: 1px solid rgba(255,255,255,0.15); }
  .badge-green  { background: rgba(74,222,128,0.12);  color: #4ade80; border: 1px solid rgba(74,222,128,0.2); }
  .badge-red    { background: rgba(248,113,113,0.12); color: #f87171; border: 1px solid rgba(248,113,113,0.2); }
  .badge-yellow { background: rgba(250,204,21,0.12);  color: #fbbf24; border: 1px solid rgba(250,204,21,0.2); }
  .badge-gray   { background: rgba(255,255,255,0.06); color: rgba(255,255,255,0.4); border: 1px solid rgba(255,255,255,0.08); }

  /* ── XP BAR ── */
  .xp-outer { height: 5px; background: rgba(255,255,255,0.08); border-radius: 99px; overflow: hidden; }
  .xp-inner { height: 100%; background: #fff; border-radius: 99px; transition: width 0.8s ease; }

  /* ── TIMER ── */
  .timer-outer { height: 6px; background: rgba(255,255,255,0.08); border-radius: 99px; overflow: hidden; }
  .timer-inner { height: 100%; border-radius: 99px; transition: width 1s linear, background 0.3s; }

  /* ── ANSWER OPTION ── */
  .option {
    width: 100%; padding: 14px 18px; border-radius: 11px;
    border: 1px solid rgba(255,255,255,0.1);
    background: rgba(255,255,255,0.04);
    font-family: 'Inter', sans-serif; font-size: 15px; color: #ddd;
    text-align: left; cursor: pointer; transition: all 0.15s;
    display: flex; align-items: center; gap: 12px;
  }
  .option:hover { border-color: rgba(255,255,255,0.3); background: rgba(255,255,255,0.08); color: #fff; }
  .option.correct { border-color: #4ade80; background: rgba(74,222,128,0.1); color: #4ade80; }
  .option.wrong   { border-color: #f87171; background: rgba(248,113,113,0.1); color: #f87171; }
  .option.disabled { pointer-events: none; opacity: 0.45; }
  .option.disabled.correct { opacity: 1; }
  .option-letter {
    width: 26px; height: 26px; border-radius: 6px;
    background: rgba(255,255,255,0.07); font-size: 12px; font-weight: 600;
    display: flex; align-items: center; justify-content: center;
    flex-shrink: 0; color: rgba(255,255,255,0.4);
  }
  .option.correct .option-letter { background: rgba(74,222,128,0.2); color: #4ade80; }
  .option.wrong   .option-letter { background: rgba(248,113,113,0.2); color: #f87171; }

  /* ── MISC ── */
  hr { border: none; border-top: 1px solid rgba(255,255,255,0.08); margin: 16px 0; }

  .fade { animation: fadeIn 0.22s ease; }
  @keyframes fadeIn { from { opacity: 0; transform: translateY(6px); } to { opacity: 1; transform: translateY(0); } }

  ::-webkit-scrollbar { width: 4px; }
  ::-webkit-scrollbar-thumb { background: rgba(255,255,255,0.12); border-radius: 4px; }

  .tabs { display: flex; gap: 3px; background: rgba(255,255,255,0.05); padding: 4px; border-radius: 10px; margin-bottom: 20px; }
  .tab {
    flex: 1; padding: 8px; border-radius: 8px; border: none;
    background: transparent; font-family: 'Inter', sans-serif;
    font-size: 13px; font-weight: 500; color: rgba(255,255,255,0.35);
    cursor: pointer; transition: all 0.15s;
  }
  .tab.active { background: rgba(255,255,255,0.1); color: #fff; }

  .lb-row {
    display: flex; align-items: center; gap: 12px;
    padding: 11px 14px; border-radius: 9px; transition: background 0.15s;
  }
  .lb-row:hover { background: rgba(255,255,255,0.04); }
  .lb-row.me { background: rgba(255,255,255,0.07); border: 1px solid rgba(255,255,255,0.1); }

  .avatar {
    border-radius: 50%; display: flex; align-items: center;
    justify-content: center; font-weight: 600; flex-shrink: 0;
    font-size: 13px; color: #fff;
  }

  .stat { background: rgba(255,255,255,0.05); border-radius: 10px; padding: 14px; text-align: center; border: 1px solid rgba(255,255,255,0.07); }
  .stat-val { font-size: 22px; font-weight: 700; color: #fff; }
  .stat-lbl { font-size: 12px; color: rgba(255,255,255,0.4); margin-top: 2px; }

  .subject-card {
    background: rgba(18,18,18,0.88); border: 1px solid rgba(255,255,255,0.09);
    border-radius: 14px; padding: 20px; cursor: pointer;
    transition: border-color 0.2s, transform 0.2s; backdrop-filter: blur(8px);
  }
  .subject-card:hover { border-color: rgba(255,255,255,0.3); transform: translateY(-2px); }

  .dot-green { width: 7px; height: 7px; border-radius: 50%; background: #4ade80; display: inline-block; animation: dp 1.5s ease-in-out infinite; }
  @keyframes dp { 0%,100% { opacity: 1; } 50% { opacity: 0.35; } }

  .popup {
    position: fixed; top: 28%; left: 50%; transform: translateX(-50%);
    font-size: 26px; font-weight: 700; pointer-events: none; z-index: 200;
    animation: popFloat 1s ease both;
  }
  @keyframes popFloat {
    0%   { opacity: 0; transform: translateX(-50%) translateY(8px); }
    25%  { opacity: 1; }
    80%  { opacity: 1; }
    100% { opacity: 0; transform: translateX(-50%) translateY(-28px); }
  }

  .radar-wrap { position: relative; width: 96px; height: 96px; margin: 0 auto; }
  .radar-ring { position: absolute; inset: 0; border-radius: 50%; border: 1px solid rgba(255,255,255,0.3); animation: rr 2s ease-out infinite; }
  .radar-ring:nth-child(2) { animation-delay: 0.65s; }
  .radar-ring:nth-child(3) { animation-delay: 1.3s; }
  @keyframes rr { 0% { opacity: 0.6; transform: scale(1); } 100% { opacity: 0; transform: scale(2.3); } }
  .radar-center { position: absolute; inset: 0; display: flex; align-items: center; justify-content: center; }

  .page    { padding: 28px 24px; max-width: 960px; margin: 0 auto; position: relative; z-index: 1; }
  .page-md { max-width: 680px; }

  /* divider line */
  .section-label {
    font-size: 11px; font-weight: 600; letter-spacing: 1px;
    color: rgba(255,255,255,0.3); text-transform: uppercase; margin-bottom: 12px;
  }
`;

// ─── MOCK DATA ────────────────────────────────────────────────────────────────

const QUESTIONS = [
  { q: "Newton's second law states:", opts: ["F = ma", "E = mc²", "v = u + at", "p = mv"], ans: 0 },
  { q: "Atomic number of Carbon?", opts: ["6", "8", "12", "14"], ans: 0 },
  { q: "Solve: 2x + 5 = 17, find x", opts: ["5", "6", "7", "4"], ans: 1 },
  { q: "Speed of light (approx)?", opts: ["3×10⁸ m/s", "3×10⁶ m/s", "3×10¹⁰ m/s", "3×10⁴ m/s"], ans: 0 },
  { q: "Theory of relativity proposed by?", opts: ["Newton", "Bohr", "Einstein", "Curie"], ans: 2 },
];

const BOARD = [
  { rank: 1, name: "Arjun S.",  pts: 14820, wins: 89, av: "AS", hue: "rgba(250,204,21,0.2)",  col: "#fbbf24" },
  { rank: 2, name: "Priya K.",  pts: 13240, wins: 76, av: "PK", hue: "rgba(203,213,225,0.15)", col: "#cbd5e1" },
  { rank: 3, name: "Rahul M.",  pts: 11670, wins: 63, av: "RM", hue: "rgba(253,186,116,0.15)", col: "#fdba74" },
  { rank: 4, name: "You",       pts: 9840,  wins: 48, av: "YO", hue: "rgba(255,255,255,0.12)", col: "#fff", me: true },
  { rank: 5, name: "Sneha T.",  pts: 8920,  wins: 41, av: "ST", hue: "rgba(74,222,128,0.12)",  col: "#4ade80" },
  { rank: 6, name: "Vikram R.", pts: 7450,  wins: 35, av: "VR", hue: "rgba(192,132,252,0.12)", col: "#c084fc" },
  { rank: 7, name: "Ananya P.", pts: 6230,  wins: 28, av: "AP", hue: "rgba(125,211,252,0.12)", col: "#7dd3fc" },
];

const SUBJECTS = [
  { name: "Physics",     icon: "⚡", topics: 24, color: "#fff",    progress: 68 },
  { name: "Chemistry",   icon: "⚗️", topics: 31, color: "#c084fc", progress: 45 },
  { name: "Mathematics", icon: "∑",  topics: 42, color: "#4ade80", progress: 82 },
  { name: "Biology",     icon: "🧬", topics: 28, color: "#fb923c", progress: 31 },
  { name: "History",     icon: "📜", topics: 19, color: "#f472b6", progress: 55 },
  { name: "Comp. Sci",   icon: "💻", topics: 36, color: "#7dd3fc", progress: 90 },
];

// ─── COMPONENTS ──────────────────────────────────────────────────────────────

function Navbar({ screen, go, user }) {
  if (!user || screen === "auth") return null;
  const links = [
    { id: "dashboard",   label: "Home" },
    { id: "matchmaking", label: "Battle" },
    { id: "leaderboard", label: "Rankings" },
    { id: "rooms",       label: "Rooms" },
    { id: "study",       label: "Study" },
  ];
  const isActive = (id) =>
    screen === id ||
    (screen === "quiz"   && id === "matchmaking") ||
    (screen === "result" && id === "matchmaking");

  return (
    <nav className="nav">
      <img src={LOGO} alt="EduKnights" className="nav-logo-img" />
      <div className="nav-links">
        {links.map(l => (
          <button key={l.id} className={`nav-btn ${isActive(l.id) ? "active" : ""}`} onClick={() => go(l.id)}>
            {l.label}
          </button>
        ))}
      </div>
      <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
        <span className="badge badge-green"><span className="dot-green" style={{ marginRight: 4 }} />Online</span>
        <div className="avatar" onClick={() => go("dashboard")}
          style={{ width: 32, height: 32, background: "rgba(255,255,255,0.1)", border: "1px solid rgba(255,255,255,0.2)", cursor: "pointer" }}>
          {(user?.name || "Y")[0].toUpperCase()}
        </div>
      </div>
    </nav>
  );
}

// ─── AUTH ─────────────────────────────────────────────────────────────────────

function Auth({ onLogin }) {
  const [mode, setMode] = useState("login");
  const [f, setF] = useState({ name: "", email: "", pass: "" });

  return (
    <div style={{ minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", padding: 24, position: "relative", zIndex: 1 }}>
      <div className="fade" style={{ width: "100%", maxWidth: 380 }}>
        <div style={{ textAlign: "center", marginBottom: 28 }}>
          <img src={LOGO} alt="EduKnights" style={{ height: 80, objectFit: "contain", marginBottom: 8 }} />
          <p style={{ fontSize: 14, color: "rgba(255,255,255,0.4)" }}>Sign in to start competing</p>
        </div>

        <div className="card" style={{ padding: 28 }}>
          <div className="tabs">
            <button className={`tab ${mode === "login"  ? "active" : ""}`} onClick={() => setMode("login")}>Sign in</button>
            <button className={`tab ${mode === "signup" ? "active" : ""}`} onClick={() => setMode("signup")}>Sign up</button>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            {mode === "signup" && (
              <div className="fade">
                <label>Username</label>
                <input className="input" placeholder="Your name" value={f.name} onChange={e => setF({ ...f, name: e.target.value })} />
              </div>
            )}
            <div>
              <label>Email</label>
              <input className="input" placeholder="you@email.com" type="email" value={f.email} onChange={e => setF({ ...f, email: e.target.value })} />
            </div>
            <div>
              <label>Password</label>
              <input className="input" placeholder="••••••••" type="password" value={f.pass} onChange={e => setF({ ...f, pass: e.target.value })} />
            </div>
            <button className="btn btn-white btn-lg btn-full" style={{ marginTop: 4 }}
              onClick={() => onLogin({ name: f.name || "You", pts: 9840, wins: 48, level: 23, xp: 720, xpMax: 1000 })}>
              {mode === "login" ? "Sign in →" : "Create account →"}
            </button>
            <button className="btn btn-outline btn-full"
              onClick={() => onLogin({ name: "Guest", pts: 0, wins: 0, level: 1, xp: 0, xpMax: 1000 })}>
              Continue as guest
            </button>
          </div>
        </div>

        <p style={{ textAlign: "center", fontSize: 12, color: "rgba(255,255,255,0.25)", marginTop: 16 }}>
          10,000+ students already competing
        </p>
      </div>
    </div>
  );
}

// ─── DASHBOARD ────────────────────────────────────────────────────────────────

function Dashboard({ user, go }) {
  const recent = [
    { opp: "Arjun S.", res: "Win",  score: "4–2", xp: "+120" },
    { opp: "Sneha T.", res: "Win",  score: "5–1", xp: "+150" },
    { opp: "Priya K.", res: "Loss", score: "2–5", xp: "+40"  },
  ];

  return (
    <div className="page fade">
      {/* Top grid */}
      <div style={{ display: "grid", gridTemplateColumns: "270px 1fr", gap: 16, marginBottom: 16 }}>

        {/* Profile */}
        <div className="card">
          <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 18 }}>
            <div className="avatar" style={{ width: 44, height: 44, background: "rgba(255,255,255,0.1)", border: "1px solid rgba(255,255,255,0.18)", fontSize: 16 }}>
              {(user.name || "Y")[0].toUpperCase()}
            </div>
            <div>
              <div style={{ fontWeight: 600, fontSize: 15 }}>{user.name || "You"}</div>
              <div style={{ fontSize: 12, color: "rgba(255,255,255,0.4)" }}>Level {user.level} · Gold rank</div>
            </div>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8, marginBottom: 18 }}>
            {[["Points", user.pts?.toLocaleString()], ["Wins", user.wins], ["Streak", "5 🔥"], ["Rank", "#4"]].map(([l, v]) => (
              <div key={l} className="stat"><div className="stat-val">{v}</div><div className="stat-lbl">{l}</div></div>
            ))}
          </div>

          <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}>
            <span style={{ fontSize: 12, color: "rgba(255,255,255,0.4)" }}>Level {user.level}</span>
            <span style={{ fontSize: 12, color: "rgba(255,255,255,0.6)", fontWeight: 500 }}>{user.xp} / {user.xpMax} XP</span>
          </div>
          <div className="xp-outer"><div className="xp-inner" style={{ width: `${(user.xp / user.xpMax) * 100}%` }} /></div>
        </div>

        {/* Battle CTA */}
        <div className="card" style={{ display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center", gap: 16, textAlign: "center", border: "1px solid rgba(255,255,255,0.14)" }}>
          <div style={{ fontSize: 44 }}>⚔️</div>
          <div>
            <div style={{ fontWeight: 700, fontSize: 20, marginBottom: 4 }}>Ready to battle?</div>
            <div style={{ fontSize: 14, color: "rgba(255,255,255,0.45)" }}>Match against a real opponent now</div>
          </div>
          <button className="btn btn-white btn-lg" onClick={() => go("matchmaking")}>Find opponent</button>
          <div style={{ display: "flex", gap: 8 }}>
            <span className="badge badge-green"><span className="dot-green" style={{ marginRight: 4 }} />1,284 online</span>
            <span className="badge badge-gray">~12s wait</span>
          </div>
        </div>
      </div>

      {/* Bottom grid */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>

        {/* Recent battles */}
        <div className="card">
          <div className="section-label">Recent battles</div>
          <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
            {recent.map((b, i) => (
              <div key={i} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "10px 12px", background: "rgba(255,255,255,0.04)", borderRadius: 8, border: "1px solid rgba(255,255,255,0.05)" }}>
                <span style={{ fontSize: 14 }}>vs {b.opp}</span>
                <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
                  <span style={{ fontSize: 13, color: "rgba(255,255,255,0.3)" }}>{b.score}</span>
                  <span className={`badge ${b.res === "Win" ? "badge-green" : "badge-red"}`}>{b.res}</span>
                  <span style={{ fontSize: 12, color: "rgba(255,255,255,0.5)", fontWeight: 500 }}>{b.xp}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Leaderboard preview */}
        <div className="card">
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
            <div className="section-label" style={{ marginBottom: 0 }}>Top players</div>
            <button className="btn btn-dim btn-sm" onClick={() => go("leaderboard")}>See all</button>
          </div>
          {BOARD.slice(0, 4).map((p, i) => (
            <div key={i} className={`lb-row ${p.me ? "me" : ""}`}>
              <div style={{ width: 20, fontSize: 13, color: "rgba(255,255,255,0.3)", fontWeight: 600 }}>#{p.rank}</div>
              <div className="avatar" style={{ width: 32, height: 32, background: p.hue, border: `1px solid ${p.col}33` }}>{p.av}</div>
              <div style={{ flex: 1, fontSize: 14 }}>
                {p.name}
                {p.me && <span className="badge badge-white" style={{ marginLeft: 6, fontSize: 10 }}>you</span>}
              </div>
              <div style={{ fontSize: 13, color: "rgba(255,255,255,0.5)", fontWeight: 500 }}>{p.pts.toLocaleString()}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ─── MATCHMAKING ──────────────────────────────────────────────────────────────

function Matchmaking({ go }) {
  const [phase, setPhase] = useState("searching");
  const [dots, setDots] = useState("");

  useEffect(() => {
    const d = setInterval(() => setDots(v => v.length >= 3 ? "" : v + "."), 450);
    const t = setTimeout(() => { setPhase("found"); clearInterval(d); }, 3000);
    return () => { clearInterval(d); clearTimeout(t); };
  }, []);

  useEffect(() => {
    if (phase === "found") { const t = setTimeout(() => go("quiz"), 2500); return () => clearTimeout(t); }
  }, [phase]);

  return (
    <div style={{ minHeight: "calc(100vh - 60px)", display: "flex", alignItems: "center", justifyContent: "center", position: "relative", zIndex: 1 }}>
      <div className="fade" style={{ textAlign: "center", maxWidth: 360, padding: 24 }}>
        {phase === "searching" ? (
          <>
            <div className="radar-wrap" style={{ marginBottom: 28 }}>
              <div className="radar-ring" /><div className="radar-ring" /><div className="radar-ring" />
              <div className="radar-center">
                <div style={{ width: 50, height: 50, borderRadius: "50%", background: "rgba(255,255,255,0.08)", border: "1px solid rgba(255,255,255,0.18)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 22 }}>⚔️</div>
              </div>
            </div>
            <div style={{ fontWeight: 600, fontSize: 18, marginBottom: 6 }}>Finding opponent{dots}</div>
            <div style={{ fontSize: 14, color: "rgba(255,255,255,0.4)", marginBottom: 24 }}>Scanning 1,284 online players</div>
            <button className="btn btn-dim" onClick={() => go("dashboard")}>Cancel</button>
          </>
        ) : (
          <div className="fade">
            <div style={{ fontSize: 13, color: "#4ade80", fontWeight: 600, marginBottom: 22, background: "rgba(74,222,128,0.1)", border: "1px solid rgba(74,222,128,0.2)", padding: "8px 16px", borderRadius: 8, display: "inline-block" }}>
              ✓ Opponent found!
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: 28, justifyContent: "center" }}>
              <div style={{ textAlign: "center" }}>
                <div className="avatar" style={{ width: 56, height: 56, background: "rgba(255,255,255,0.1)", border: "1px solid rgba(255,255,255,0.2)", fontSize: 17, margin: "0 auto 8px" }}>YO</div>
                <div style={{ fontSize: 14, fontWeight: 600 }}>You</div>
                <span className="badge badge-yellow" style={{ marginTop: 4 }}>Gold</span>
              </div>
              <div style={{ fontWeight: 700, fontSize: 22, color: "rgba(255,255,255,0.25)" }}>vs</div>
              <div style={{ textAlign: "center" }}>
                <div className="avatar" style={{ width: 56, height: 56, background: "rgba(251,191,36,0.15)", border: "1px solid rgba(251,191,36,0.3)", fontSize: 17, margin: "0 auto 8px" }}>AS</div>
                <div style={{ fontSize: 14, fontWeight: 600 }}>Arjun S.</div>
                <span className="badge badge-yellow" style={{ marginTop: 4 }}>Legend</span>
              </div>
            </div>
            <div style={{ fontSize: 13, color: "rgba(255,255,255,0.3)", marginTop: 22 }}>Starting in a moment...</div>
          </div>
        )}
      </div>
    </div>
  );
}

// ─── QUIZ ─────────────────────────────────────────────────────────────────────

function Quiz({ go }) {
  const [qi, setQi]         = useState(0);
  const [sel, setSel]       = useState(null);
  const [time, setTime]     = useState(20);
  const [myScore, setMy]    = useState(0);
  const [oppScore, setOpp]  = useState(0);
  const [popup, setPopup]   = useState(null);
  const timer = useRef(null);

  const q    = QUESTIONS[qi];
  const pct  = (time / 20) * 100;
  const tCol = time > 12 ? "#fff" : time > 6 ? "#fbbf24" : "#f87171";

  const next = () => {
    setTimeout(() => {
      if (qi + 1 >= QUESTIONS.length) { go("result"); return; }
      setQi(n => n + 1); setSel(null); setTime(20);
    }, 1100);
  };

  useEffect(() => {
    if (sel !== null) return;
    timer.current = setInterval(() => {
      setTime(t => { if (t <= 1) { clearInterval(timer.current); pick(-1); return 0; } return t - 1; });
    }, 1000);
    return () => clearInterval(timer.current);
  }, [qi, sel]);

  const pick = (i) => {
    if (sel !== null) return;
    clearInterval(timer.current);
    setSel(i);
    if (i === q.ans) {
      const pts = Math.max(50, time * 10);
      setMy(s => s + pts);
      setPopup(`+${pts}`);
    } else {
      setOpp(s => s + Math.floor(Math.random() * 80 + 50));
      setPopup("Missed");
    }
    setTimeout(() => setPopup(null), 1000);
    next();
  };

  return (
    <div style={{ padding: 24, maxWidth: 680, margin: "0 auto", position: "relative", zIndex: 1 }} className="fade">
      {popup && <div className="popup" style={{ color: popup.startsWith("+") ? "#4ade80" : "#f87171" }}>{popup}</div>}

      {/* Scores */}
      <div className="card" style={{ padding: "14px 20px", marginBottom: 14, display: "flex", alignItems: "center" }}>
        <div style={{ flex: 1, textAlign: "center" }}>
          <div style={{ fontSize: 11, color: "rgba(255,255,255,0.35)", marginBottom: 2, letterSpacing: 0.5 }}>YOU</div>
          <div style={{ fontSize: 28, fontWeight: 700 }}>{myScore}</div>
        </div>
        <div style={{ fontSize: 12, color: "rgba(255,255,255,0.25)", fontWeight: 600 }}>Q {qi + 1} / {QUESTIONS.length}</div>
        <div style={{ flex: 1, textAlign: "center" }}>
          <div style={{ fontSize: 11, color: "rgba(255,255,255,0.35)", marginBottom: 2, letterSpacing: 0.5 }}>ARJUN S.</div>
          <div style={{ fontSize: 28, fontWeight: 700, color: "#f87171" }}>{oppScore}</div>
        </div>
      </div>

      {/* Timer */}
      <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 16 }}>
        <div className="timer-outer" style={{ flex: 1 }}>
          <div className="timer-inner" style={{ width: `${pct}%`, background: tCol }} />
        </div>
        <div style={{ fontSize: 16, fontWeight: 700, color: tCol, minWidth: 22, textAlign: "right" }}>{time}</div>
      </div>

      {/* Question */}
      <div className="card" style={{ marginBottom: 12, padding: "20px 22px" }}>
        <div style={{ fontSize: 12, color: "rgba(255,255,255,0.3)", marginBottom: 10, letterSpacing: 0.5 }}>QUESTION {qi + 1}</div>
        <div style={{ fontSize: 17, fontWeight: 500, lineHeight: 1.55 }}>{q.q}</div>
      </div>

      {/* Options */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
        {q.opts.map((opt, i) => {
          let cls = "option";
          if (sel !== null) {
            if (i === q.ans) cls += " correct";
            else if (i === sel) cls += " wrong";
            else cls += " disabled";
          }
          return (
            <button key={i} className={cls} onClick={() => pick(i)}>
              <div className="option-letter">{["A","B","C","D"][i]}</div>
              {opt}
            </button>
          );
        })}
      </div>
    </div>
  );
}

// ─── RESULT ───────────────────────────────────────────────────────────────────

function Result({ go }) {
  return (
    <div style={{ minHeight: "calc(100vh - 60px)", display: "flex", alignItems: "center", justifyContent: "center", padding: 24, position: "relative", zIndex: 1 }}>
      <div className="fade" style={{ textAlign: "center", maxWidth: 400, width: "100%" }}>
        <div style={{ fontSize: 52, marginBottom: 14 }}>🏆</div>
        <h2 style={{ fontSize: 24, fontWeight: 700, marginBottom: 4 }}>You won!</h2>
        <p style={{ fontSize: 14, color: "rgba(255,255,255,0.4)", marginBottom: 28 }}>Great performance</p>

        <div className="card" style={{ marginBottom: 20, padding: 20 }}>
          <div style={{ display: "flex", justifyContent: "space-around", marginBottom: 18 }}>
            <div style={{ textAlign: "center" }}>
              <div style={{ fontSize: 11, color: "rgba(255,255,255,0.35)", marginBottom: 6 }}>YOUR SCORE</div>
              <div style={{ fontSize: 32, fontWeight: 700 }}>380</div>
            </div>
            <div style={{ alignSelf: "center", fontWeight: 700, fontSize: 18, color: "rgba(255,255,255,0.2)" }}>vs</div>
            <div style={{ textAlign: "center" }}>
              <div style={{ fontSize: 11, color: "rgba(255,255,255,0.35)", marginBottom: 6 }}>OPPONENT</div>
              <div style={{ fontSize: 32, fontWeight: 700, color: "#f87171" }}>220</div>
            </div>
          </div>
          <hr />
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 10 }}>
            {[["Accuracy", "80%"], ["Avg Speed", "12s"], ["XP Earned", "+150"]].map(([l, v]) => (
              <div key={l} className="stat"><div className="stat-val" style={{ fontSize: 17 }}>{v}</div><div className="stat-lbl">{l}</div></div>
            ))}
          </div>
        </div>

        <div style={{ display: "flex", gap: 10, justifyContent: "center" }}>
          <button className="btn btn-white btn-lg" onClick={() => go("matchmaking")}>Play again</button>
          <button className="btn btn-outline btn-lg" onClick={() => go("dashboard")}>Home</button>
        </div>
      </div>
    </div>
  );
}

// ─── LEADERBOARD ─────────────────────────────────────────────────────────────

function Leaderboard({ go }) {
  const [tab, setTab] = useState("global");
  const medals = ["🥇", "🥈", "🥉"];

  return (
    <div className="page page-md fade">
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
        <h2 style={{ fontSize: 20, fontWeight: 700 }}>Leaderboard</h2>
        <button className="btn btn-white btn-sm" onClick={() => go("matchmaking")}>⚔️ Battle</button>
      </div>

      <div className="tabs">
        {["global","weekly","friends"].map(t => (
          <button key={t} className={`tab ${tab === t ? "active" : ""}`} onClick={() => setTab(t)}>
            {t[0].toUpperCase() + t.slice(1)}
          </button>
        ))}
      </div>

      {/* Podium */}
      <div style={{ display: "flex", alignItems: "flex-end", gap: 10, marginBottom: 20, justifyContent: "center" }}>
        {[BOARD[1], BOARD[0], BOARD[2]].map((p, i) => {
          const h    = [100, 135, 82][i];
          const rank = [2, 1, 3][i];
          return (
            <div key={i} style={{ textAlign: "center", flex: 1 }}>
              <div className="avatar" style={{ width: 44, height: 44, background: p.hue, border: `1px solid ${p.col}44`, margin: "0 auto 6px" }}>{p.av}</div>
              <div style={{ fontSize: 13, fontWeight: 600, marginBottom: 2 }}>{p.name.split(" ")[0]}</div>
              <div style={{ fontSize: 12, color: "rgba(255,255,255,0.4)", marginBottom: 6 }}>{p.pts.toLocaleString()}</div>
              <div style={{ height: h, background: i === 1 ? "rgba(251,191,36,0.1)" : "rgba(255,255,255,0.04)", borderRadius: "8px 8px 0 0", border: "1px solid rgba(255,255,255,0.08)", borderBottom: "none", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 24 }}>
                {medals[rank - 1]}
              </div>
            </div>
          );
        })}
      </div>

      <div className="card" style={{ padding: 8 }}>
        {BOARD.map((p, i) => (
          <div key={i} className={`lb-row ${p.me ? "me" : ""}`}>
            <div style={{ width: 24, fontSize: 13, color: "rgba(255,255,255,0.3)", fontWeight: 600, textAlign: "center" }}>#{p.rank}</div>
            <div className="avatar" style={{ width: 34, height: 34, background: p.hue, border: `1px solid ${p.col}33` }}>{p.av}</div>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 14, fontWeight: p.me ? 600 : 400 }}>
                {p.name}
                {p.me && <span className="badge badge-white" style={{ marginLeft: 6, fontSize: 10 }}>you</span>}
              </div>
              <div style={{ fontSize: 12, color: "rgba(255,255,255,0.3)" }}>{p.wins} wins</div>
            </div>
            <div style={{ fontSize: 14, fontWeight: 600 }}>{p.pts.toLocaleString()}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── ROOMS ────────────────────────────────────────────────────────────────────

function Rooms({ go }) {
  const [tab, setTab] = useState("create");
  const [created, setCreated] = useState(false);
  const [code, setCode] = useState("");
  const rooms = [
    { code: "XK193", host: "Arjun S.",  players: "2/4", subject: "Physics",   full: false },
    { code: "ZM847", host: "Priya K.",  players: "3/4", subject: "Math",      full: false },
    { code: "PL023", host: "Rahul M.", players: "4/4", subject: "Chemistry", full: true  },
  ];

  return (
    <div className="page page-md fade">
      <h2 style={{ fontSize: 20, fontWeight: 700, marginBottom: 20 }}>Custom Rooms</h2>
      <div className="tabs">
        {["create","join","browse"].map(t => (
          <button key={t} className={`tab ${tab === t ? "active" : ""}`} onClick={() => setTab(t)}>
            {t[0].toUpperCase() + t.slice(1)}
          </button>
        ))}
      </div>

      {tab === "create" && (
        <div className="fade">
          {!created ? (
            <div className="card">
              <div style={{ fontWeight: 600, fontSize: 15, marginBottom: 18 }}>Create a room</div>
              <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
                <div><label>Room name</label><input className="input" placeholder="e.g. Physics Practice" /></div>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
                  <div><label>Subject</label>
                    <select className="input" style={{ cursor: "pointer" }}>
                      {["Physics","Math","Chemistry","Biology"].map(s => <option key={s}>{s}</option>)}
                    </select>
                  </div>
                  <div><label>Max players</label>
                    <select className="input" style={{ cursor: "pointer" }}>
                      {["2","3","4"].map(n => <option key={n}>{n}</option>)}
                    </select>
                  </div>
                </div>
                <button className="btn btn-white btn-lg btn-full" onClick={() => setCreated(true)}>Create room</button>
              </div>
            </div>
          ) : (
            <div className="card fade" style={{ textAlign: "center", padding: 32 }}>
              <div style={{ fontSize: 32, marginBottom: 12 }}>🚪</div>
              <div style={{ fontSize: 13, color: "rgba(255,255,255,0.4)", marginBottom: 8 }}>Share this code with friends</div>
              <div style={{ fontSize: 36, fontWeight: 700, letterSpacing: 10, marginBottom: 16 }}>SW4829</div>
              <div style={{ marginBottom: 20 }}><span className="badge badge-green">1/4 players joined</span></div>
              <div style={{ display: "flex", gap: 10, justifyContent: "center" }}>
                <button className="btn btn-white" onClick={() => go("quiz")}>▶ Start battle</button>
                <button className="btn btn-outline" onClick={() => setCreated(false)}>Close room</button>
              </div>
            </div>
          )}
        </div>
      )}

      {tab === "join" && (
        <div className="fade">
          <div className="card" style={{ textAlign: "center", padding: 32 }}>
            <div style={{ fontSize: 32, marginBottom: 14 }}>🔑</div>
            <div style={{ fontWeight: 600, fontSize: 16, marginBottom: 16 }}>Enter room code</div>
            <input className="input" style={{ textAlign: "center", fontSize: 22, letterSpacing: 8, maxWidth: 220, margin: "0 auto" }}
              placeholder="— — — — — —" maxLength={6} value={code} onChange={e => setCode(e.target.value.toUpperCase())} />
            <div style={{ marginTop: 16 }}>
              <button className="btn btn-white btn-lg" onClick={() => code.length >= 4 && go("quiz")}>Join room →</button>
            </div>
          </div>
        </div>
      )}

      {tab === "browse" && (
        <div className="fade" style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          {rooms.map((r, i) => (
            <div key={i} className="card" style={{ display: "flex", alignItems: "center", gap: 14, opacity: r.full ? 0.5 : 1 }}>
              <div style={{ fontWeight: 700, fontSize: 15, letterSpacing: 2, minWidth: 60, color: "rgba(255,255,255,0.7)" }}>{r.code}</div>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 14, fontWeight: 500, marginBottom: 4 }}>{r.host}'s room</div>
                <div style={{ display: "flex", gap: 8 }}>
                  <span className="badge badge-white">{r.subject}</span>
                  <span className="badge badge-gray">👥 {r.players}</span>
                </div>
              </div>
              <button className={`btn btn-sm ${r.full ? "btn-dim" : "btn-success"}`} disabled={r.full} onClick={() => !r.full && go("quiz")}>
                {r.full ? "Full" : "Join"}
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

// ─── STUDY ────────────────────────────────────────────────────────────────────

function Study({ go }) {
  const [sel, setSel] = useState(null);
  const topicMap = {
    Physics:     ["Kinematics","Laws of Motion","Work & Energy","Gravitation","Thermodynamics","Waves","Electrostatics","Optics"],
    Chemistry:   ["Atomic Structure","Chemical Bonding","Organic Chemistry","Electrochemistry","Equilibrium"],
    Mathematics: ["Algebra","Trigonometry","Calculus","Statistics","Probability","Coordinate Geometry"],
    Biology:     ["Cell Biology","Genetics","Evolution","Human Physiology","Ecology"],
    History:     ["Ancient Civilizations","Medieval Period","World War I","World War II","Independence Movements"],
    "Comp. Sci": ["Algorithms","Data Structures","Operating Systems","Networks","AI & ML"],
  };

  return (
    <div className="page fade">
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
        <h2 style={{ fontSize: 20, fontWeight: 700 }}>Study Hub</h2>
        {sel && <button className="btn btn-outline btn-sm" onClick={() => setSel(null)}>← Back</button>}
      </div>

      {!sel ? (
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 14 }}>
          {SUBJECTS.map((s, i) => (
            <div key={i} className="subject-card" onClick={() => setSel(s.name)}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 14 }}>
                <div style={{ fontSize: 28 }}>{s.icon}</div>
                <span className="badge badge-gray">{s.topics} topics</span>
              </div>
              <div style={{ fontWeight: 600, fontSize: 15, marginBottom: 12 }}>{s.name}</div>
              <div>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 5 }}>
                  <span style={{ fontSize: 12, color: "rgba(255,255,255,0.35)" }}>Progress</span>
                  <span style={{ fontSize: 12, color: s.color, fontWeight: 500 }}>{s.progress}%</span>
                </div>
                <div className="xp-outer">
                  <div style={{ height: "100%", width: `${s.progress}%`, borderRadius: 99, background: s.color }} />
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="fade">
          <div className="card">
            <div style={{ fontWeight: 600, fontSize: 15, marginBottom: 16 }}>{sel} — Topics</div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(190px, 1fr))", gap: 8 }}>
              {(topicMap[sel] || []).map((t, i) => (
                <div key={i} style={{ padding: "12px 14px", borderRadius: 9, border: "1px solid rgba(255,255,255,0.08)", background: "rgba(255,255,255,0.03)", display: "flex", alignItems: "center", justifyContent: "space-between", cursor: "pointer", transition: "border-color 0.15s" }}
                  onMouseEnter={e => e.currentTarget.style.borderColor = "rgba(255,255,255,0.25)"}
                  onMouseLeave={e => e.currentTarget.style.borderColor = "rgba(255,255,255,0.08)"}>
                  <span style={{ fontSize: 14 }}>{t}</span>
                  <button className="btn btn-white btn-sm" style={{ fontSize: 11, padding: "4px 10px" }} onClick={() => go("matchmaking")}>Battle</button>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// ─── APP ROOT ─────────────────────────────────────────────────────────────────

export default function EduKnights() {
  const [screen, setScreen] = useState("auth");
  const [user, setUser]     = useState(null);
  const [k, setK]           = useState(0);

  const go    = (s) => { setK(n => n + 1); setScreen(s); };
  const login = (u) => { setUser(u); go("dashboard"); };

  const views = {
    auth:        <Auth onLogin={login} />,
    dashboard:   <Dashboard user={user || {}} go={go} />,
    matchmaking: <Matchmaking go={go} />,
    quiz:        <Quiz go={go} />,
    result:      <Result go={go} />,
    leaderboard: <Leaderboard go={go} />,
    rooms:       <Rooms go={go} />,
    study:       <Study go={go} />,
  };

  return (
    <div className="app">
      <style>{S}</style>
      <Navbar screen={screen} go={go} user={user} />
      <div key={k}>{views[screen] || views.auth}</div>
    </div>
  );
}
