import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, ArrowRight, Menu, X } from "lucide-react";
import dwlloLogo from "../assets/dwllo-logo.png";

/* ─── types ─────────────────────────────────────────────── */
type FPQResponses = {
  primary: string;
  budget: string;
  monthly: string;
  risk: string;
  priority: string;
  timeline: string;
  school: string;
  lean: string;
  rental: string;
};

/* ─── question definitions ──────────────────────────────── */
const QUESTIONS = [
  {
    key: "primary" as keyof FPQResponses,
    question: "What is your primary reason for buying?",
    options: [
      { value: "personal residence", label: "Personal residence" },
      { value: "investment property", label: "Investment property" },
      { value: "vacation home", label: "Vacation home" },
    ],
  },
  {
    key: "budget" as keyof FPQResponses,
    question: "How would you describe your budget situation?",
    options: [
      { value: "very tight", label: "Very tight — I need to stay well under my max budget" },
      { value: "somewhat tight", label: "Somewhat tight — little room for flexibility" },
      { value: "comfortable", label: "Comfortable — I have some wiggle room" },
      { value: "flexible", label: "Flexible — I can stretch for the right property" },
      { value: "very flexible", label: "Very flexible — budget is not a primary concern" },
    ],
  },
  {
    key: "monthly" as keyof FPQResponses,
    question: "What is your monthly budget range?",
    options: [
      { value: "<1500", label: "Under $1,500" },
      { value: "1500-2500", label: "$1,500 – $2,500" },
      { value: "2500-3500", label: "$2,500 – $3,500" },
      { value: "3500+", label: "$3,500+" },
    ],
  },
  {
    key: "risk" as keyof FPQResponses,
    question: "How comfortable are you with financial risk?",
    options: [
      { value: "conservative", label: "Conservative" },
      { value: "moderate", label: "Moderate" },
      { value: "aggressive", label: "Aggressive" },
    ],
  },
  {
    key: "priority" as keyof FPQResponses,
    question: "Cash flow vs appreciation — if you could only have one, which would you prioritize?",
    options: [
      { value: "strong rental income", label: "Strong rental income" },
      { value: "high long-term price growth", label: "High long-term price growth" },
      { value: "best lifestyle fit", label: "Best lifestyle fit (schools, neighborhood, quality)" },
    ],
  },
  {
    key: "timeline" as keyof FPQResponses,
    question: "How long do you realistically plan to own this property?",
    options: [
      { value: "<3", label: "Less than 3 years" },
      { value: "3-5", label: "3 – 5 years" },
      { value: "5-10", label: "5 – 10 years" },
      { value: "10+", label: "10+ years" },
    ],
  },
  {
    key: "school" as keyof FPQResponses,
    question: "How important is school quality in your property search?",
    options: [
      { value: "not important", label: "Not important" },
      { value: "nice to have", label: "Nice to have" },
      { value: "very important", label: "Very important" },
    ],
  },
  {
    key: "lean" as keyof FPQResponses,
    question: "Which statement best describes your approach to this purchase?",
    options: [
      { value: "purely lifestyle", label: "Purely a lifestyle decision" },
      { value: "primarily lifestyle", label: "Primarily lifestyle, but I want a decent investment" },
      { value: "balanced", label: "A balance of lifestyle and investment" },
      { value: "primarily investment", label: "Primarily an investment, but I want to enjoy living there" },
      { value: "purely financial", label: "Purely a financial investment decision" },
    ],
  },
  {
    key: "rental" as keyof FPQResponses,
    question: "Do you plan to rent this property now or in the future?",
    options: [
      { value: "never", label: "Never" },
      { value: "maybe", label: "Maybe in the future" },
      { value: "yes", label: "Yes, I plan to rent it out" },
    ],
  },
] as const;

const TOTAL = QUESTIONS.length;

/* ─── component ─────────────────────────────────────────── */
export function FinancialProfileQuiz() {
  const navigate = useNavigate();
  const [step, setStep] = useState(-1); // -1 = intro card, 0-indexed question index after
  const [responses, setResponses] = useState<FPQResponses>({
    primary: "",
    budget: "",
    monthly: "",
    risk: "",
    priority: "",
    timeline: "",
    school: "",
    lean: "",
    rental: "",
  });
  const [menuOpen, setMenuOpen] = useState(false);
  const [animDir, setAnimDir] = useState<"forward" | "back">("forward");
  const [animating, setAnimating] = useState(false);
  const [scores, setScores] = useState<Record<string, number> | null>(null);
  const [scoresLoading, setScoresLoading] = useState(false);

  const current = step >= 0 ? QUESTIONS[step] : null;
  const selectedValue = current ? responses[current.key] : "";
  const progress = step >= 0 ? ((step + 1) / TOTAL) * 100 : 0;

  useEffect(() => {
    const link = document.createElement("link");
    link.rel = "stylesheet";
    link.href = "https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@300;400;500&family=Outfit:wght@300;400;500&display=swap";
    document.head.appendChild(link);
    return () => { document.head.removeChild(link); };
  }, []);

  function pick(value: string) {
    setResponses((prev) => ({ ...prev, [current.key]: value }));
  }

  function go(dir: "forward" | "back") {
    if (animating) return;
    setAnimDir(dir);
    setAnimating(true);
    setTimeout(async () => {
      if (dir === "forward") {
        if (step < TOTAL - 1) {
          setStep((s) => s + 1);
          setAnimating(false);
        } else {
          localStorage.setItem("fpqResponses", JSON.stringify(responses));
          setScoresLoading(true);
          setAnimating(false);
          try {
            const res = await fetch("http://127.0.0.1:5000/score", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify(responses),
            });
            const data = await res.json();
            setScores(data);
          } catch (e) {
            console.error("Score fetch failed:", e);
            navigate("/dashboard");
          } finally {
            setScoresLoading(false);
          }
        }
      } else {
        if (step > 0) setStep((s) => s - 1);
        else if (step === 0) setStep(-1);
        setAnimating(false);
      }
    }, 320);
  }

  const canAdvance = step === -1 || selectedValue !== "";

  return (
    <>
      {/* ── global styles ── */}
      <style>{`
        .fpq-root {
          font-family: 'Outfit', sans-serif;
          min-height: 100vh;
          display: flex;
          flex-direction: column;
          position: relative;
          overflow-x: hidden;
        }

        /* sky background */
        .fpq-bg {
          position: fixed;
          inset: 0;
          background:
            radial-gradient(ellipse 120% 70% at 75% 20%, rgba(255,255,255,0.72) 0%, transparent 60%),
            radial-gradient(ellipse 80% 50% at 20% 60%, rgba(255,255,255,0.45) 0%, transparent 55%),
            linear-gradient(170deg, #c9dff0 0%, #a4c7e0 35%, #7eaed4 65%, #b5cfe8 100%);
          z-index: 0;
        }

        /* floating cloud blobs */
        .fpq-cloud {
          position: fixed;
          border-radius: 50%;
          background: rgba(255,255,255,0.6);
          filter: blur(40px);
          pointer-events: none;
          z-index: 0;
        }

        /* toolbar */
        .fpq-toolbar {
          position: fixed;
          top: 0; left: 0; right: 0;
          z-index: 100;
          height: 60px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 0 0.6rem;
          background: rgba(30,60,100,0.55);
          backdrop-filter: blur(20px);
          -webkit-backdrop-filter: blur(20px);
          border-bottom: 1px solid rgba(255,255,255,0.2);
          box-shadow: 0 2px 24px rgba(10,30,70,0.25);
        }
        .fpq-toolbar-logo {
          height: 105px;
          filter: brightness(0) invert(1);
          opacity: 1;
          cursor: pointer;
          object-fit: contain;
          margin-top: 8px;
        }
        .fpq-menu-btn {
          background: rgba(255,255,255,0.18);
          border: 1px solid rgba(255,255,255,0.35);
          border-radius: 10px;
          color: white;
          width: 40px; height: 40px;
          display: flex; align-items: center; justify-content: center;
          cursor: pointer;
          backdrop-filter: blur(8px);
          transition: background 0.2s;
        }
        .fpq-menu-btn:hover { background: rgba(255,255,255,0.28); }

        /* menu drawer */
        .fpq-drawer {
          position: fixed;
          top: 0; right: 0; bottom: 0;
          width: 260px;
          background: rgba(10, 22, 35, 0.92);
          backdrop-filter: blur(24px);
          z-index: 200;
          padding: 2rem 1.5rem;
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
          transform: translateX(100%);
          transition: transform 0.32s cubic-bezier(0.22,1,0.36,1);
        }
        .fpq-drawer.open { transform: translateX(0); }
        .fpq-drawer a {
          color: rgba(255,255,255,0.75);
          text-decoration: none;
          font-size: 0.95rem;
          font-weight: 300;
          letter-spacing: 0.05em;
          transition: color 0.15s;
        }
        .fpq-drawer a:hover { color: white; }
        .fpq-overlay {
          position: fixed; inset: 0;
          background: rgba(0,0,0,0.3);
          z-index: 150;
          opacity: 0;
          pointer-events: none;
          transition: opacity 0.25s;
        }
        .fpq-overlay.open { opacity: 1; pointer-events: all; }

        /* main quiz area */
        .fpq-main {
          position: relative;
          z-index: 10;
          flex: 1;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          padding: 7rem 1.25rem 5rem;
        }

        /* step counter */
        .fpq-step-label {
          display: inline-flex;
          align-items: center;
          background: rgba(15,30,50,0.45);
          backdrop-filter: blur(10px);
          -webkit-backdrop-filter: blur(10px);
          border: 1px solid rgba(255,255,255,0.3);
          border-radius: 999px;
          padding: 0.4rem 1.1rem;
          color: white;
          font-size: 0.75rem;
          font-weight: 600;
          letter-spacing: 0.18em;
          text-transform: uppercase;
          margin-bottom: 1rem;
          text-align: center;
          box-shadow: 0 2px 12px rgba(0,0,0,0.15);
        }

        /* card */
        .fpq-card {
          background: rgba(255,255,255,0.62);
          backdrop-filter: blur(28px);
          -webkit-backdrop-filter: blur(28px);
          border: 1px solid rgba(255,255,255,0.7);
          border-radius: 28px;
          padding: 2.6rem 2.4rem 2rem;
          width: 100%;
          max-width: 620px;
          box-shadow:
            0 8px 32px rgba(30, 70, 120, 0.12),
            0 2px 8px rgba(255,255,255,0.4) inset;
          transition: opacity 0.28s ease, transform 0.28s ease;
        }
        .fpq-card.fade-out-forward {
          opacity: 0;
          transform: translateX(-36px);
        }
        .fpq-card.fade-out-back {
          opacity: 0;
          transform: translateX(36px);
        }

        .fpq-question {
          font-family: 'Cormorant Garamond', serif;
          font-size: 2rem;
          font-weight: 400;
          color: #1a2e3f;
          line-height: 1.25;
          margin-bottom: 1.8rem;
        }

        /* option tiles */
        .fpq-options {
          display: flex;
          flex-direction: column;
          gap: 0.65rem;
        }
        .fpq-option {
          background: rgba(255,255,255,0.55);
          border: 1.5px solid rgba(200,220,240,0.7);
          border-radius: 14px;
          padding: 0.9rem 1.1rem;
          cursor: pointer;
          transition: all 0.18s ease;
          font-size: 0.95rem;
          color: #2a4060;
          font-weight: 300;
          display: flex;
          align-items: center;
          gap: 0.75rem;
          user-select: none;
        }
        .fpq-option:hover {
          background: rgba(255,255,255,0.82);
          border-color: rgba(100,160,220,0.6);
          transform: translateX(3px);
        }
        .fpq-option.selected {
          background: rgba(255,255,255,0.92);
          border-color: #5b9bd5;
          color: #0f2030;
        }
        .fpq-option-dot {
          width: 18px; height: 18px;
          border-radius: 50%;
          border: 1.5px solid rgba(100,160,210,0.5);
          flex-shrink: 0;
          background: transparent;
          transition: all 0.18s;
          position: relative;
        }
        .fpq-option.selected .fpq-option-dot {
          border-color: #3a7fc1;
          background: #3a7fc1;
        }
        .fpq-option.selected .fpq-option-dot::after {
          content: '';
          position: absolute;
          top: 50%; left: 50%;
          transform: translate(-50%,-50%);
          width: 6px; height: 6px;
          border-radius: 50%;
          background: white;
        }

        /* nav row */
        .fpq-nav {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-top: 1.6rem;
          gap: 0.75rem;
        }
        .fpq-btn-back {
          display: flex; align-items: center; gap: 0.4rem;
          background: rgba(180,210,240,0.45);
          border: 1px solid rgba(255,255,255,0.55);
          border-radius: 9999px;
          padding: 0.6rem 1.1rem;
          color: #2a4060;
          font-size: 0.875rem;
          cursor: pointer;
          transition: background 0.15s;
          font-family: 'Outfit', sans-serif;
        }
        .fpq-btn-back:hover { background: rgba(255,255,255,0.55); }

        .fpq-btn-next {
          display: flex; align-items: center; gap: 0.5rem;
          background: #1a2e3f;
          border: none;
          border-radius: 9999px;
          padding: 0.7rem 1.5rem;
          color: white;
          font-size: 0.9rem;
          font-weight: 400;
          letter-spacing: 0.05em;
          cursor: pointer;
          transition: all 0.18s;
          font-family: 'Outfit', sans-serif;
          flex: 1;
          justify-content: center;
        }
        .fpq-btn-next:hover:not(:disabled) {
          background: #0f1e2b;
          transform: translateY(-1px);
          box-shadow: 0 6px 20px rgba(15,30,43,0.3);
        }
        .fpq-btn-next:disabled {
          opacity: 0.38;
          cursor: not-allowed;
        }

        /* intro card */
        .fpq-intro-card {
          background: rgba(255,255,255,0.82);
          backdrop-filter: blur(16px);
          -webkit-backdrop-filter: blur(16px);
          border-radius: 20px;
          padding: 2.8rem 2.4rem 2.2rem;
          width: 100%;
          max-width: 560px;
          box-shadow: 0 8px 40px rgba(15,40,70,0.12);
          text-align: center;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 1rem;
        }
        .fpq-intro-icon {
          width: 52px;
          height: 52px;
          background: linear-gradient(135deg, #c9dff0, #7eaed4);
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          margin-bottom: 0.25rem;
        }
        .fpq-intro-title {
          font-family: 'Cormorant Garamond', serif;
          font-size: 1.85rem;
          font-weight: 400;
          color: #1a2e3f;
          line-height: 1.2;
          margin: 0;
        }
        .fpq-intro-body {
          font-size: 0.92rem;
          color: #5a7a96;
          font-weight: 300;
          line-height: 1.65;
          margin: 0;
          max-width: 400px;
        }
        .fpq-intro-pills {
          display: flex;
          gap: 0.6rem;
          flex-wrap: wrap;
          justify-content: center;
          margin-top: 0.25rem;
        }
        .fpq-intro-pill {
          background: rgba(126,174,212,0.15);
          border: 1px solid rgba(126,174,212,0.35);
          border-radius: 999px;
          padding: 0.3rem 0.85rem;
          font-size: 0.75rem;
          color: #2a5a80;
          font-weight: 500;
          letter-spacing: 0.04em;
        }


        .fpq-progress-wrap {
          position: fixed;
          bottom: 0; left: 0; right: 0;
          z-index: 50;
          padding: 1rem 2rem 1.4rem;
          background: linear-gradient(to top, rgba(15,30,60,0.35), transparent);
          backdrop-filter: blur(6px);
          -webkit-backdrop-filter: blur(6px);
        }
        .fpq-progress-inner {
          max-width: 580px;
          margin: 0 auto;
          display: flex;
          align-items: center;
          gap: 1rem;
        }
        .fpq-progress-label {
          font-size: 0.68rem;
          font-weight: 600;
          letter-spacing: 0.14em;
          text-transform: uppercase;
          color: rgba(255,255,255,0.9);
          white-space: nowrap;
          flex-shrink: 0;
          text-shadow: 0 1px 4px rgba(0,0,0,0.2);
        }
        .fpq-progress-track {
          flex: 1;
          height: 7px;
          background: rgba(255,255,255,0.2);
          border-radius: 999px;
          position: relative;
          overflow: hidden;
          box-shadow: inset 0 1px 3px rgba(0,0,0,0.12), 0 1px 0 rgba(255,255,255,0.1);
        }
        .fpq-progress-fill {
          position: absolute;
          top: 0; left: 0; bottom: 0;
          background: linear-gradient(90deg, rgba(255,255,255,0.65), white);
          border-radius: 999px;
          transition: width 0.45s cubic-bezier(0.22,1,0.36,1);
          box-shadow: 0 0 10px rgba(255,255,255,0.6);
        }
        .fpq-progress-pct {
          font-size: 0.68rem;
          font-weight: 600;
          letter-spacing: 0.1em;
          color: rgba(255,255,255,0.9);
          white-space: nowrap;
          flex-shrink: 0;
          text-shadow: 0 1px 4px rgba(0,0,0,0.2);
        }
      `}</style>

      <div className="fpq-root">
        {/* sky bg */}
        <div className="fpq-bg" />
        <div className="fpq-cloud" style={{ width: 480, height: 220, top: -80, right: -60 }} />
        <div className="fpq-cloud" style={{ width: 300, height: 160, top: 60, right: 220, filter: "blur(30px)", background: "rgba(255,255,255,0.45)" }} />
        <div className="fpq-cloud" style={{ width: 360, height: 180, bottom: "30%", left: -80 }} />
        <div className="fpq-cloud" style={{ width: 200, height: 110, top: "40%", left: "30%", filter: "blur(50px)", background: "rgba(255,255,255,0.3)" }} />

        {/* overlay for menu */}
        <div
          className={`fpq-overlay${menuOpen ? " open" : ""}`}
          onClick={() => setMenuOpen(false)}
        />

        {/* drawer */}
        <div className={`fpq-drawer${menuOpen ? " open" : ""}`}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "0.5rem" }}>
            <img src={dwlloLogo} alt="dwllo" className="fpq-toolbar-logo"  />
            <button onClick={() => setMenuOpen(false)} style={{ background: "none", border: "none", color: "rgba(255,255,255,0.6)", cursor: "pointer" }}>
              <X size={20} />
            </button>
          </div>
          <a href="/dashboard">Properties</a>
          <a href="/risk-analysis">Risk Analysis</a>
          <a href="/roundup">RoundUp Buddy</a>
          <a href="/savings">Savings Tracker</a>
          <a href="/property-evaluation">Property Value</a>
          <a href="/login">Log In</a>
        </div>

        {/* toolbar */}
        <nav className="fpq-toolbar">
          <img
            src={dwlloLogo}
            alt="dwllo"
            className="fpq-toolbar-logo"
            onClick={() => navigate("/")}
          />
          <button className="fpq-menu-btn" onClick={() => setMenuOpen(true)}>
            <Menu size={18} />
          </button>
        </nav>

        {/* main */}
        <main className="fpq-main">
          {step === -1 ? (
            /* ── Intro Card ── */
            <div className="fpq-intro-card">
              <div className="fpq-intro-icon">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#1a5a90" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>
                  <polyline points="9 22 9 12 15 12 15 22"/>
                </svg>
              </div>
              <h2 className="fpq-intro-title">Find your perfect home match</h2>
              <p className="fpq-intro-body">
                Take a short quiz to get personalized property recommendations tailored to your financial profile, lifestyle, and goals.
              </p>
              <div className="fpq-intro-pills">
                <span className="fpq-intro-pill">9 quick questions</span>
                <span className="fpq-intro-pill">~2 minutes</span>
                <span className="fpq-intro-pill">Personalized results</span>
              </div>
              <div className="fpq-nav" style={{ marginTop: "0.5rem", justifyContent: "center" }}>
                <button
                  className="fpq-btn-next"
                  onClick={() => go("forward")}
                >
                  Get started <ArrowRight size={15} />
                </button>
              </div>
            </div>
          ) : (
            <>
              <p className="fpq-step-label">{step + 1} of {TOTAL}</p>

              <div
                className={`fpq-card${animating ? (animDir === "forward" ? " fade-out-forward" : " fade-out-back") : ""}`}
              >
                <h2 className="fpq-question">{current!.question}</h2>

                <div className="fpq-options">
                  {current!.options.map((opt) => (
                    <div
                      key={opt.value}
                      className={`fpq-option${selectedValue === opt.value ? " selected" : ""}`}
                      onClick={() => pick(opt.value)}
                    >
                      <span className="fpq-option-dot" />
                      {opt.label}
                    </div>
                  ))}
                </div>

                <div className="fpq-nav">
                  <button className="fpq-btn-back" onClick={() => go("back")}>
                    <ArrowLeft size={14} /> Back
                  </button>
                  <button
                    className="fpq-btn-next"
                    disabled={!canAdvance}
                    onClick={() => go("forward")}
                  >
                    {step === TOTAL - 1 ? "Find my home" : "Continue"} <ArrowRight size={15} />
                  </button>
                </div>
              </div>
            </>
          )}
        </main>

        {/* progress bar */}
        {step >= 0 && (
        <div className="fpq-progress-wrap">
          <div className="fpq-progress-inner">
            <span className="fpq-progress-label">{step + 1} of {TOTAL} questions</span>
            <div className="fpq-progress-track">
              <div className="fpq-progress-fill" style={{ width: `${progress}%` }} />
            </div>
            <span className="fpq-progress-pct">{Math.round(progress)}% complete</span>
          </div>
        </div>
        )}

      </div>

      {/* Scores overlay */}
      {(scoresLoading || scores) && (
        <div style={{
          position: "fixed", inset: 0, background: "rgba(10,20,40,0.7)",
          display: "flex", alignItems: "center", justifyContent: "center", zIndex: 1000,
        }}>
          {scoresLoading ? (
            <div style={{ color: "white", fontSize: "1.2rem", fontWeight: 500 }}>
              Calculating your profile…
            </div>
          ) : scores && (
            <div style={{
              background: "white", borderRadius: "20px", padding: "2.5rem",
              maxWidth: "440px", width: "90%", boxShadow: "0 20px 60px rgba(0,0,0,0.3)",
            }}>
              <h2 style={{ fontSize: "1.5rem", fontWeight: 700, color: "#111827", marginBottom: "0.25rem" }}>
                Your Financial Profile
              </h2>
              <p style={{ color: "#6b7280", fontSize: "0.9rem", marginBottom: "1.5rem" }}>
                Here's how your answers score across key home-buying dimensions.
              </p>
              <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem", marginBottom: "2rem" }}>
                {Object.entries(scores).map(([key, value]) => {
                  const pct = value as number;
                  const color = pct >= 80 ? "#16a34a" : pct >= 60 ? "#d97706" : "#dc2626";
                  const label = key.replace(/_/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());
                  return (
                    <div key={key}>
                      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "0.3rem" }}>
                        <span style={{ fontSize: "0.88rem", fontWeight: 600, color: "#374151" }}>{label}</span>
                        <span style={{ fontSize: "0.88rem", fontWeight: 700, color }}>{pct}</span>
                      </div>
                      <div style={{ height: "6px", borderRadius: "999px", background: "#e5e7eb" }}>
                        <div style={{ height: "100%", borderRadius: "999px", width: `${pct}%`, background: color, transition: "width 0.6s ease" }} />
                      </div>
                    </div>
                  );
                })}
              </div>
              <button
                onClick={() => navigate("/dashboard")}
                style={{
                  width: "100%", padding: "0.85rem", borderRadius: "12px", border: "none",
                  background: "linear-gradient(135deg, #1a6ef5, #1557cc)", color: "white",
                  fontWeight: 700, fontSize: "0.95rem", cursor: "pointer",
                }}
              >
                View Matching Properties →
              </button>
            </div>
          )}
        </div>
      )}
    </>
  );
}