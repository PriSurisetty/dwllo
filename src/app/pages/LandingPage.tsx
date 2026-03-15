import { Link } from "react-router-dom";
import { motion, useInView } from "framer-motion";
import { useRef, useState, useEffect } from "react";
import {
  Calculator,
  Search,
  Home as HomeIcon,
  ArrowRight,
  LogIn,
  TrendingUp,
  PiggyBank,
  ShieldCheck,
  MapPin,
  CheckCircle2,
  Activity,
  Facebook,
  Twitter,
  Instagram,
  Linkedin,
} from "lucide-react";

function PawPrint({
  className = "",
  style,
}: {
  className?: string;
  style?: React.CSSProperties;
}) {
  return (
    <svg
      className={className}
      style={style}
      viewBox="0 0 40 40"
      fill="currentColor"
      xmlns="http://www.w3.org/2000/svg"
    >
      <ellipse cx="12" cy="8" rx="4" ry="5" />
      <ellipse cx="28" cy="8" rx="4" ry="5" />
      <ellipse cx="6" cy="18" rx="3.5" ry="4.5" />
      <ellipse cx="34" cy="18" rx="3.5" ry="4.5" />
      <path d="M20 14c-7 0-13 5-11 13 1 4 5 8 11 8s10-4 11-8c2-8-4-13-11-13z" />
    </svg>
  );
}

function Blob({
  className = "",
  style,
}: {
  className?: string;
  style?: React.CSSProperties;
}) {
  return (
    <svg
      className={className}
      style={style}
      viewBox="0 0 200 200"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M47.5,-61.2C59.9,-51.5,67.2,-35.2,70.3,-18.3C73.4,-1.4,72.3,16.1,64.5,29.9C56.7,43.7,42.2,53.8,26.5,60.1C10.8,66.4,-6.1,68.9,-22.4,64.7C-38.7,60.5,-54.4,49.6,-63.5,34.6C-72.6,19.6,-75.1,0.5,-70.3,-16C-65.5,-32.5,-53.4,-46.4,-39.4,-55.8C-25.4,-65.2,-9.5,-70.1,5.6,-67C20.7,-63.9,35.1,-70.9,47.5,-61.2Z"
        transform="translate(100 100)"
        fill="currentColor"
      />
    </svg>
  );
}

function HeartClickAnimation() {
  const [liked, setLiked] = useState(false);
  const [phase, setPhase] = useState<"idle" | "moving" | "clicking" | "done">("idle");

  useEffect(() => {
    // Start the sequence after a short delay on mount
    const t1 = setTimeout(() => setPhase("moving"), 1200);
    const t2 = setTimeout(() => setPhase("clicking"), 2000);
    const t3 = setTimeout(() => { setLiked(true); setPhase("done"); }, 2300);
    // Loop: reset and replay every 5s
    const t4 = setTimeout(() => {
      setLiked(false);
      setPhase("idle");
    }, 4800);
    return () => [t1, t2, t3, t4].forEach(clearTimeout);
  }, [phase === "idle" ? "idle" : undefined]);

  // Re-trigger loop when it resets to idle
  useEffect(() => {
    if (phase !== "idle") return;
    const t = setTimeout(() => setPhase("moving"), 1200);
    return () => clearTimeout(t);
  }, [phase]);

  const cursorVisible = phase === "moving" || phase === "clicking";
  const isClicking = phase === "clicking";

  return (
    <div className="absolute top-3 right-3">
      {/* Heart button */}
      <motion.div
        className="flex h-8 w-8 items-center justify-center rounded-full shadow-md"
        animate={{
          backgroundColor: "#ffffff",
          scale: phase === "clicking" ? 0.85 : liked ? [1, 1.3, 1] : 1,
        }}
        transition={{ duration: 0.25, ease: "easeOut" }}
      >
        <motion.span
          className="text-sm leading-none"
          animate={{ scale: liked ? [1, 1.4, 1] : 1 }}
          transition={{ duration: 0.3, ease: "backOut" }}
        >
          {liked ? "♥️" : "🤍"}
        </motion.span>
      </motion.div>

      {/* Cursor */}
      <motion.div
        className="pointer-events-none absolute"
        style={{ bottom: -28, right: -20 }}
        initial={{ opacity: 0, x: 18, y: 18 }}
        animate={
          phase === "moving"
            ? { opacity: 1, x: 0, y: 0 }
            : phase === "clicking"
            ? { opacity: 1, x: 0, y: 0, scale: 0.85 }
            : phase === "done"
            ? { opacity: 0, x: 0, y: 0 }
            : { opacity: 0, x: 18, y: 18 }
        }
        transition={{ duration: 0.35, ease: "easeOut" }}
      >
        <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
          <path
            d="M4 2L4 16L7.5 12.5L10.5 19L12.5 18L9.5 11.5L14 11.5L4 2Z"
            fill="white"
            stroke="#1e293b"
            strokeWidth="1.2"
            strokeLinejoin="round"
          />
        </svg>
      </motion.div>

      {/* Pop particles when liked */}
      {liked && (
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
          {[0, 60, 120, 180, 240, 300].map((angle) => (
            <motion.div
              key={angle}
              className="absolute h-1.5 w-1.5 rounded-full bg-red-400"
              initial={{ opacity: 1, x: 0, y: 0, scale: 1 }}
              animate={{
                opacity: 0,
                x: Math.cos((angle * Math.PI) / 180) * 16,
                y: Math.sin((angle * Math.PI) / 180) * 16,
                scale: 0,
              }}
              transition={{ duration: 0.5, ease: "easeOut" }}
            />
          ))}
        </div>
      )}
    </div>
  );
}

function useCountUpLoop(target: number, decimals = 0, duration = 2, delay = 0.3, pauseAt = 2, resetDuration = 0.8) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });
  const [value, setValue] = useState(0);
  const loopRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const runCycle = () => {
    // Count up
    const startTime = performance.now();
    const countUp = (now: number) => {
      const elapsed = (now - startTime) / 1000;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(parseFloat((eased * target).toFixed(decimals)));
      if (progress < 1) {
        requestAnimationFrame(countUp);
      } else {
        setValue(target);
        // Pause at top, then count down
        loopRef.current = setTimeout(() => {
          const downStart = performance.now();
          const countDown = (now2: number) => {
            const el = (now2 - downStart) / 1000;
            const prog = Math.min(el / resetDuration, 1);
            const eased2 = 1 - Math.pow(1 - prog, 2);
            setValue(parseFloat((target * (1 - eased2)).toFixed(decimals)));
            if (prog < 1) {
              requestAnimationFrame(countDown);
            } else {
              setValue(0);
              // Pause at bottom, then loop
              loopRef.current = setTimeout(runCycle, 600);
            }
          };
          requestAnimationFrame(countDown);
        }, pauseAt * 1000);
      }
    };
    setTimeout(() => requestAnimationFrame(countUp), delay * 1000);
  };

  useEffect(() => {
    if (!isInView) return;
    runCycle();
    return () => { if (loopRef.current) clearTimeout(loopRef.current); };
  }, [isInView]);

  return { ref, value };
}

function useCountUp(target: number, decimals = 0, duration = 2, delay = 0.3) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!isInView) return;
    const timeout = setTimeout(() => {
      const startTime = performance.now();
      const animate = (now: number) => {
        const elapsed = (now - startTime) / 1000;
        const progress = Math.min(elapsed / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        setValue(parseFloat((eased * target).toFixed(decimals)));
        if (progress < 1) requestAnimationFrame(animate);
        else setValue(target);
      };
      requestAnimationFrame(animate);
    }, delay * 1000);
    return () => clearTimeout(timeout);
  }, [isInView]);

  return { ref, value };
}

function RoundUpCounter() {
  const { ref, value } = useCountUpLoop(342000, 0, 2, 0, 1.5, 1.0);

  return (
    <div ref={ref} className="relative h-56 w-56">
      <motion.div
        className="absolute inset-0 rounded-full"
        style={{ background: "#fef3c7" }}
        animate={{ scale: [1, 1.06, 1], opacity: [0.2, 0.35, 0.2] }}
        transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
      />
      <svg className="absolute inset-0 h-full w-full -rotate-90" viewBox="0 0 100 100">
        <circle cx="50" cy="50" r="46" fill="none" stroke="#fde8b1" strokeWidth="4" />
        <motion.circle
          cx="50" cy="50" r="46"
          fill="none"
          stroke="#f59e0b"
          strokeWidth="4"
          strokeLinecap="round"
          strokeDasharray="289"
          animate={{ strokeDashoffset: 289 - (value / 1240.85) * 289 }}
          transition={{ duration: 0.05, ease: "linear" }}
        />
      </svg>
      <div className="relative flex h-full w-full flex-col items-center justify-center rounded-full bg-white shadow-[0_20px_50px_rgba(245,158,11,0.18)]">
        <p className="mb-1 text-xs text-slate-400">Total Saved</p>
        <p className="text-3xl font-bold" style={{ color: "#f59e0b" }}>
          ${value.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
        </p>
        <PawPrint className="mt-2 h-5 w-5 opacity-30" style={{ color: "#f59e0b" }} />
      </div>
    </div>
  );
}

function LoanTrackerCard() {
  const { ref, value: balance } = useCountUpLoop(342000, 0, 2, 0.2, 2.5, 1.0);
  const { ref: ref2, value: rate } = useCountUpLoop(4.2, 1, 1.8, 0.4, 2.5, 1.0);
  const { ref: ref3, value: monthly } = useCountUpLoop(2100, 0, 1.8, 0.5, 2.5, 1.0);

  return (
    <div
      ref={ref}
      className="w-full rounded-[30px] p-10 text-white shadow-[0_20px_55px_rgba(15,23,42,0.18)]"
      style={{ background: "#0f172a" }}
    >
      <div className="space-y-7">
        <div>
          <p className="mb-1 text-xs text-slate-400">Remaining Balance</p>
          <p className="font-mono text-4xl font-bold">
            ${balance.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
          </p>
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div className="rounded-2xl p-4" style={{ background: "#1e293b" }}>
            <p className="mb-1 text-xs text-slate-400">Interest Rate</p>
            <p ref={ref2} className="text-xl font-bold">{rate.toFixed(1)}%</p>
          </div>
          <div className="rounded-2xl p-4" style={{ background: "#1e293b" }}>
            <p className="mb-1 text-xs text-slate-400">Monthly Pay</p>
            <p ref={ref3} className="text-xl font-bold">
              ${monthly.toLocaleString("en-US")}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

function AnimatedChart() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });
  const [cycle, setCycle] = useState(0);

  useEffect(() => {
    if (!isInView) return;
    // Full cycle: draw (1.4s) + pause (2s) + reset pause (0.3s) = ~4s total
    const interval = setInterval(() => setCycle(c => c + 1), 4200);
    return () => clearInterval(interval);
  }, [isInView]);

  return (
    <div
      ref={ref}
      className="h-28 rounded-bl border-b border-l"
      style={{ borderColor: "#065f46" }}
    >
      <svg className="h-full w-full" viewBox="0 0 100 50" overflow="visible">
        <motion.path
          key={`fill-${cycle}`}
          d="M0,45 Q25,40 50,20 T100,5 L100,50 L0,50 Z"
          fill="url(#chartGradient)"
          initial={{ opacity: 0 }}
          animate={{ opacity: [0, 1, 1, 0] }}
          transition={{ duration: 4.0, times: [0, 0.35, 0.85, 1], ease: "easeInOut" }}
        />
        <defs>
          <linearGradient id="chartGradient" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#10b981" stopOpacity="0.25" />
            <stop offset="100%" stopColor="#10b981" stopOpacity="0" />
          </linearGradient>
        </defs>
        <motion.path
          key={`line-${cycle}`}
          d="M0,45 Q25,40 50,20 T100,5"
          fill="none"
          stroke="#10b981"
          strokeWidth="2.5"
          strokeLinecap="round"
          initial={{ pathLength: 0, opacity: 1 }}
          animate={{ pathLength: [0, 1, 1, 0], opacity: [1, 1, 1, 0] }}
          transition={{ duration: 4.0, times: [0, 0.35, 0.85, 1], ease: "easeInOut" }}
        />
        <motion.circle
          key={`dot-${cycle}`}
          cx="100" cy="5" r="2" fill="#34d399"
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: [0, 0, 1, 1, 0], scale: [0, 0, 1, 1, 0] }}
          transition={{ duration: 4.0, times: [0, 0.33, 0.38, 0.85, 1] }}
        />
        <motion.circle
          key={`pulse-${cycle}`}
          cx="100" cy="5" r="4"
          fill="none" stroke="#34d399" strokeWidth="1"
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: [0, 0, 0.6, 0], scale: [0, 0, 1.8, 2.5] }}
          transition={{ duration: 4.0, times: [0, 0.33, 0.6, 0.85] }}
        />
      </svg>
    </div>
  );
}

function AnimatedBars() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });
  const [cycle, setCycle] = useState(0);

  useEffect(() => {
    if (!isInView) return;
    // up (0.8s) + pause (2s) + down (0.6s) + pause (0.5s) = ~4s
    const interval = setInterval(() => setCycle(c => c + 1), 4200);
    return () => clearInterval(interval);
  }, [isInView]);

  const bars = [
    { heightPct: 50, delay: 0 },
    { heightPct: 75, delay: 0.1 },
    { heightPct: 90, delay: 0.2 },
    { heightPct: 100, delay: 0.3 },
  ];

  return (
    <div ref={ref} className="flex h-32 items-end justify-between gap-2">
      {bars.map((bar, i) => (
        <motion.div
          key={`${cycle}-${i}`}
          className="w-full rounded-t-lg"
          style={{ background: `rgba(99,102,241,${0.2 + i * 0.2})` }}
          initial={{ height: 0 }}
          animate={{
            height: [`0%`, `${bar.heightPct}%`, `${bar.heightPct}%`, `0%`],
          }}
          transition={{
            duration: 4.0,
            times: [0, 0.25, 0.75, 1],
            delay: bar.delay,
            ease: "easeInOut",
          }}
        />
      ))}
    </div>
  );
}

export function LandingPage() {
  return (
    <div className="overflow-x-hidden bg-[#fcfcfd] text-gray-900">
      {/* HERO */}
      <section className="relative overflow-hidden bg-[#fbfbfc]">
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <Blob
            className="absolute top-[-60px] right-[-60px] h-[340px] w-[340px] opacity-[0.15]"
            style={{ color: "#3b82f6" }}
          />
          <Blob
            className="absolute bottom-[-50px] left-[-50px] h-[260px] w-[260px] opacity-[0.18]"
            style={{ color: "#f6b443" }}
          />
          <div className="absolute top-0 left-0 h-full w-full bg-[radial-gradient(ellipse_80%_50%_at_50%_0%,rgba(59,130,246,0.06),transparent)]" />

          <PawPrint
            className="absolute top-24 left-[6%] h-7 w-7 opacity-[0.14]"
            style={{ color: "#5c8df6" }}
          />
          <PawPrint
            className="absolute top-40 right-[10%] h-6 w-6 opacity-[0.12]"
            style={{ color: "#d59a2a" }}
          />
          <PawPrint
            className="absolute bottom-24 right-[7%] h-7 w-7 opacity-[0.12]"
            style={{ color: "#5c8df6" }}
          />
          <PawPrint
            className="absolute bottom-12 left-[12%] h-5 w-5 opacity-[0.1]"
            style={{ color: "#d59a2a" }}
          />
        </div>

        <div className="relative z-10 mx-auto flex min-h-[78vh] max-w-7xl items-center px-4 pt-8 pb-20 sm:px-6 lg:px-8">
          <div className="grid w-full items-center gap-14 lg:grid-cols-[1.1fr_0.9fr]">
            {/* LEFT HERO CONTENT */}
            <div className="max-w-2xl">
              <h1 className="mb-5 text-5xl font-extrabold leading-[1.05] tracking-tight text-slate-900 sm:text-6xl lg:text-7xl">
                Budget
                <span className="text-[#2f6df6]">Buddy</span>
              </h1>

              <p className="mb-10 max-w-xl text-lg italic text-slate-500 sm:text-xl">
                Your Ultimate Property Investment Companion.
              </p>


              <div className="mb-10 flex flex-col gap-4 text-sm text-slate-600 sm:flex-row sm:flex-wrap sm:gap-x-7 sm:gap-y-3">
                {[
                  "Take a 2-minute financial quiz",
                  "Find homes that fit your budget",
                  "Track loans, savings, and growth",
                ].map((t) => (
                  <div key={t} className="flex items-center gap-2.5">
                    <span className="h-2.5 w-2.5 flex-shrink-0 rounded-full bg-[#2f6df6]" />
                    <span>{t}</span>
                  </div>
                ))}
              </div>

              <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center">
                <Link to="/fpq">
                  <button
                    className="flex items-center gap-2 rounded-2xl px-8 py-4 text-base font-semibold text-white shadow-[0_16px_30px_rgba(47,109,246,0.22)] transition-all duration-200 hover:-translate-y-0.5 hover:opacity-95"
                    style={{
                      background:
                        "linear-gradient(135deg, #2f6df6 0%, #1f5be0 100%)",
                    }}
                  >
                    🚀 Get Started Now
                    <ArrowRight className="h-5 w-5" />
                  </button>
                </Link>

                <Link to="/login">
                  <button className="flex items-center gap-2 rounded-2xl border border-slate-200 bg-white px-8 py-4 text-base font-medium text-slate-700 shadow-sm transition-all duration-200 hover:border-blue-200 hover:bg-blue-50/40">
                    <LogIn className="h-5 w-5" />
                    Log In
                  </button>
                </Link>
              </div>
            </div>

            {/* RIGHT HERO VISUAL */}
            <div className="relative hidden lg:flex justify-center">
              <div className="relative w-full max-w-[460px]">
                {/* Background accent squares */}
                <div className="absolute -top-8 -right-8 h-44 w-44 rounded-[42px] bg-[#dce9ff] opacity-80" />
                <div className="absolute -bottom-8 -left-8 h-36 w-36 rounded-[34px] bg-[#fde7b8] opacity-80" />

                <div className="relative rounded-[36px] border border-slate-200 bg-white p-5 shadow-[0_28px_70px_rgba(15,23,42,0.12)]">
                  {/* Card header */}
                  <div className="mb-4 flex items-center justify-between">
                    <div className="flex items-center gap-2 text-sm font-semibold">
                      <span className="text-[#2f6df6]">BudgetBuddy</span>
                      <span>🐶</span>
                    </div>
                    <div className="h-9 w-9 rounded-full border border-slate-200 bg-slate-50 flex items-center justify-center">
                      <span className="text-base">👤</span>
                    </div>
                  </div>

                  {/* Search bar */}
                  <div className="mb-4 h-11 rounded-2xl bg-slate-100 px-4 text-sm text-slate-400 flex items-center gap-2">
                    <Search className="h-4 w-4 text-slate-300" />
                    Search Austin, TX
                  </div>

                  {/* Property listing card */}
                  <div className="rounded-3xl border border-slate-100 bg-[#fdfdfd] p-4 shadow-sm">
                    {/* House image */}
                    <div className="relative mb-3 overflow-hidden rounded-2xl">
                      <img
                        src="https://royaltexan.com/wp-content/uploads/2025/03/001-15563-Republic-Ranch-Rd.webp"
                        alt="Property listing"
                        className="h-40 w-full object-cover"
                      />
                      {/* Heart badge with cursor animation */}
                      <HeartClickAnimation />
                      {/* Risk badge overlay */}
                      <div className="absolute bottom-3 left-3 flex items-center gap-1.5 rounded-xl bg-white/90 px-2.5 py-1 backdrop-blur-sm shadow-sm">
                        <span className="text-xs">⚠️</span>
                        <span className="text-xs font-semibold text-amber-700">Moderate Risk</span>
                      </div>
                    </div>

                    {/* Address + price */}
                    <div className="mb-2">
                      <p className="text-sm font-semibold text-slate-800 leading-snug">
                        15563 Republic Ranch Rd
                      </p>
                      <p className="text-xs text-slate-400">Austin, TX 78734</p>
                    </div>
                    <p className="mb-2 text-lg font-bold text-slate-900">$1,793,000</p>

                    {/* Details row */}
                    <div className="mb-3 flex items-center gap-3 text-xs text-slate-500">
                      <span>🛏 3 bed</span>
                      <span>🛁 3 bath</span>
                      <span>📐 1,781 sqft</span>
                      <span className="ml-auto rounded-full bg-green-100 px-2 py-0.5 text-xs font-medium text-green-700">Active</span>
                    </div>

                    {/* Tags */}
                    <div className="flex gap-2">
                      <span className="rounded-full bg-green-100 px-3 py-1 text-xs font-medium text-green-700">
                        Low Risk
                      </span>
                      <span className="rounded-full bg-blue-100 px-3 py-1 text-xs font-medium text-blue-700">
                        Good Budget Fit
                      </span>
                    </div>
                  </div>

                  {/* Stats row */}
                  <div className="mt-3 grid grid-cols-2 gap-3">
                    <div className="rounded-3xl border border-slate-100 bg-slate-50 p-4">
                      <div className="mb-1 text-xs font-semibold uppercase tracking-wide text-slate-400">
                        Savings Goal
                      </div>
                      <div className="text-xl font-bold text-slate-900">$50,000</div>
                    </div>
                    <div className="rounded-3xl border border-slate-100 bg-slate-50 p-4">
                      <div className="mb-1 text-xs font-semibold uppercase tracking-wide text-slate-400">
                        Property Fit
                      </div>
                      <div className="text-xl font-bold text-[#2f6df6]">89/100</div>
                    </div>
                  </div>

                  <PawPrint
                    className="absolute -bottom-4 -right-4 h-10 w-10 opacity-15"
                    style={{ color: "#2f6df6" }}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="relative bg-white overflow-hidden">
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          <Blob className="absolute top-[5%] left-[2%] h-52 w-52 opacity-[0.07]" style={{ color: "#2f6df6" }} />
          <Blob className="absolute bottom-[5%] right-[2%] h-48 w-48 opacity-[0.07]" style={{ color: "#f6b443" }} />
        </div>
        <div className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
          <div className="mb-14 text-center">
            <h2 className="text-3xl font-bold text-slate-900 sm:text-4xl">
              Buy Smarter. Stress Less.
            </h2>
            <p className="mx-auto mt-3 max-w-2xl text-slate-500">
              A simple flow that helps users understand what they can afford,
              find better-fit homes, and plan ahead with more confidence.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
            {[
              {
                icon: <Calculator className="h-8 w-8" />,
                bg: "#e7f0ff",
                color: "#2f6df6",
                title: "1. Take a Quick Financial Quiz.",
                desc: "Complete a short quiz about your income, debts, and savings goals.",
              },
              {
                icon: <HomeIcon className="h-8 w-8" />,
                bg: "#e8f9ef",
                color: "#16a34a",
                title: "2. Discover Matches.",
                desc: "Browse a curated list of properties that specifically fit your unique financial health.",
              },
              {
                icon: <Search className="h-8 w-8" />,
                bg: "#fff3dc",
                color: "#f59e0b",
                title: "3. Track Your Savings",
                desc: "Watch your progress in real-time as you save for your dream down payment.",
              },
            ].map(({ icon, bg, color, title, desc }) => (
              <div
                key={title}
                className="rounded-[28px] border border-slate-100 bg-white p-8 text-center shadow-[0_16px_40px_rgba(15,23,42,0.04)] transition-transform duration-200 hover:-translate-y-1"
              >
                <div
                  className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl"
                  style={{ background: bg, color }}
                >
                  {icon}
                </div>
                <h3 className="mb-3 text-lg font-semibold text-slate-900">
                  {title}
                </h3>
                <p className="text-sm leading-relaxed text-slate-500">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* WHAT WE OFFER */}
      <section className="relative bg-[#f8fbff]">
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          <Blob className="absolute top-[3%] right-[3%] h-72 w-72 opacity-[0.09]" style={{ color: "#2f6df6" }} />
          <Blob className="absolute top-[35%] left-[2%] h-64 w-64 opacity-[0.08]" style={{ color: "#6366f1" }} />
          <Blob className="absolute bottom-[20%] right-[20%] h-56 w-56 opacity-[0.07]" style={{ color: "#f6b443" }} />
          <Blob className="absolute bottom-[3%] left-[3%] h-56 w-56 opacity-[0.09]" style={{ color: "#059669" }} />
        </div>

        <div className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
          <div className="mb-20 text-center">
            <h2 className="mb-3 text-4xl font-bold text-slate-900">
              What We Offer
            </h2>
            <div className="mx-auto h-1 w-16 rounded-full bg-[#2f6df6]" />
          </div>

          {/* 1 */}
          <div className="mb-28 grid items-center gap-14 md:grid-cols-2">
            <div className="space-y-5">
              <div
                className="inline-flex rounded-2xl p-3 text-white shadow-md"
                style={{ background: "#2f6df6" }}
              >
                <Search className="h-7 w-7" />
              </div>
              <h3 className="text-3xl font-bold text-slate-900">
                Find Your Perfect Home Match
              </h3>

              <div className="space-y-4">
                <div className="flex gap-4">
                  <MapPin
                    className="mt-1 h-5 w-5 shrink-0"
                    style={{ color: "#2f6df6" }}
                  />
                  <div>
                    <p className="font-semibold text-slate-800">
                      Set Your Budget and Preferences
                    </p>
                    <p className="mt-1 text-sm text-slate-500">
                      Customize your search with price range, credit score, and
                      more. Only see properties that match your financial
                      profile.
                    </p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <ShieldCheck
                    className="mt-1 h-5 w-5 shrink-0"
                    style={{ color: "#f59e0b" }}
                  />
                  <div>
                    <p className="font-semibold text-slate-800">
                      Smart Match with Risk Insights
                    </p>
                    <p className="mt-1 text-sm text-slate-500">
                      Each listing includes a built-in risk score. Easily
                      compare properties with real-time analysis.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* MAP VISUAL */}
            <div className="w-full rounded-[30px] border border-slate-300 bg-white overflow-hidden shadow-[0_20px_55px_rgba(15,23,42,0.08)]" style={{ minHeight: 380 }}>
              {/* Map header bar */}
              <div className="flex items-center justify-between px-5 py-3 border-b border-slate-100 bg-white">
                <div className="flex items-center gap-2 text-sm font-semibold text-slate-700">
                  <MapPin className="h-4 w-4 text-[#2f6df6]" />
                  Austin, TX
                </div>
                <div className="flex gap-2">
                  <span className="rounded-full bg-green-100 px-2.5 py-0.5 text-xs font-medium text-green-700">3 Matches</span>
                  <span className="rounded-full bg-blue-100 px-2.5 py-0.5 text-xs font-medium text-blue-700">Budget Fit</span>
                </div>
              </div>

              {/* SVG Map */}
              <div className="relative" style={{ height: 320 }}>
                <svg
                  viewBox="0 0 500 320"
                  xmlns="http://www.w3.org/2000/svg"
                  className="absolute inset-0 w-full h-full"
                  style={{ background: "#eef4fb" }}
                >
                  {/* Base map background fill */}
                  <rect width="500" height="320" fill="#e8f1f8" />

                  {/* Large park/green area */}
                  <ellipse cx="390" cy="80" rx="70" ry="50" fill="#d4ecd4" opacity="0.8" />
                  <ellipse cx="60" cy="240" rx="50" ry="40" fill="#d4ecd4" opacity="0.7" />

                  {/* Water body */}
                  <ellipse cx="420" cy="260" rx="60" ry="35" fill="#bdd9f0" opacity="0.7" />

                  {/* City blocks - varied sizes for realism */}
                  {/* Row 1 */}
                  <rect x="30" y="30" width="60" height="40" rx="4" fill="#dce8f5" stroke="#c8d8ec" strokeWidth="0.8" />
                  <rect x="100" y="30" width="80" height="40" rx="4" fill="#dce8f5" stroke="#c8d8ec" strokeWidth="0.8" />
                  <rect x="190" y="30" width="50" height="40" rx="4" fill="#dce8f5" stroke="#c8d8ec" strokeWidth="0.8" />
                  <rect x="250" y="30" width="70" height="40" rx="4" fill="#dce8f5" stroke="#c8d8ec" strokeWidth="0.8" />

                  {/* Row 2 */}
                  <rect x="30" y="90" width="45" height="55" rx="4" fill="#dce8f5" stroke="#c8d8ec" strokeWidth="0.8" />
                  <rect x="85" y="90" width="95" height="55" rx="4" fill="#d0e1f2" stroke="#c8d8ec" strokeWidth="0.8" />
                  <rect x="190" y="90" width="50" height="55" rx="4" fill="#dce8f5" stroke="#c8d8ec" strokeWidth="0.8" />
                  <rect x="250" y="90" width="40" height="55" rx="4" fill="#dce8f5" stroke="#c8d8ec" strokeWidth="0.8" />
                  <rect x="300" y="90" width="55" height="55" rx="4" fill="#dce8f5" stroke="#c8d8ec" strokeWidth="0.8" />

                  {/* Row 3 */}
                  <rect x="30" y="165" width="70" height="50" rx="4" fill="#dce8f5" stroke="#c8d8ec" strokeWidth="0.8" />
                  <rect x="110" y="165" width="50" height="50" rx="4" fill="#dce8f5" stroke="#c8d8ec" strokeWidth="0.8" />
                  <rect x="170" y="165" width="65" height="50" rx="4" fill="#d0e1f2" stroke="#c8d8ec" strokeWidth="0.8" />
                  <rect x="245" y="165" width="45" height="50" rx="4" fill="#dce8f5" stroke="#c8d8ec" strokeWidth="0.8" />
                  <rect x="300" y="165" width="60" height="50" rx="4" fill="#dce8f5" stroke="#c8d8ec" strokeWidth="0.8" />

                  {/* Row 4 */}
                  <rect x="110" y="230" width="60" height="45" rx="4" fill="#dce8f5" stroke="#c8d8ec" strokeWidth="0.8" />
                  <rect x="180" y="230" width="50" height="45" rx="4" fill="#dce8f5" stroke="#c8d8ec" strokeWidth="0.8" />
                  <rect x="240" y="230" width="70" height="45" rx="4" fill="#d0e1f2" stroke="#c8d8ec" strokeWidth="0.8" />
                  <rect x="320" y="230" width="50" height="45" rx="4" fill="#dce8f5" stroke="#c8d8ec" strokeWidth="0.8" />

                  {/* Roads - horizontal */}
                  <rect x="0" y="78" width="500" height="8" fill="#f0f5fa" />
                  <rect x="0" y="153" width="500" height="8" fill="#f0f5fa" />
                  <rect x="0" y="220" width="500" height="8" fill="#f0f5fa" />
                  <rect x="0" y="283" width="500" height="8" fill="#f0f5fa" />

                  {/* Roads - vertical */}
                  <rect x="0" y="0" width="8" height="320" fill="#f0f5fa" />
                  <rect x="78" y="0" width="8" height="320" fill="#f0f5fa" />
                  <rect x="178" y="0" width="8" height="320" fill="#f0f5fa" />
                  <rect x="240" y="0" width="8" height="320" fill="#f0f5fa" />
                  <rect x="295" y="0" width="8" height="320" fill="#f0f5fa" />
                  <rect x="363" y="0" width="8" height="320" fill="#f0f5fa" />
                  <rect x="492" y="0" width="8" height="320" fill="#f0f5fa" />

                  {/* Main road highlight */}
                  <rect x="0" y="153" width="500" height="9" fill="#e2ecf7" />
                  <rect x="178" y="0" width="9" height="320" fill="#e2ecf7" />

                  {/* Pin 1 - Blue / Best Match */}
                  <motion.g
                    style={{ filter: "drop-shadow(0 6px 10px rgba(47,109,246,0.45))" }}
                    initial={{ y: -40, opacity: 0, scale: 0.4 }}
                    animate={{ y: 0, opacity: 1, scale: 1 }}
                    transition={{ delay: 0.3, duration: 0.5, type: "spring", stiffness: 300, damping: 12 }}
                  >
                    <circle cx="130" cy="120" r="18" fill="#2f6df6" />
                    <circle cx="130" cy="120" r="13" fill="white" />
                    <circle cx="130" cy="120" r="7" fill="#2f6df6" />
                    <polygon points="130,142 122,130 138,130" fill="#2f6df6" />
                  </motion.g>

                  {/* Pin 2 - Green / Low Risk */}
                  <motion.g
                    style={{ filter: "drop-shadow(0 6px 10px rgba(22,163,74,0.45))" }}
                    initial={{ y: -40, opacity: 0, scale: 0.4 }}
                    animate={{ y: 0, opacity: 1, scale: 1 }}
                    transition={{ delay: 0.6, duration: 0.5, type: "spring", stiffness: 300, damping: 12 }}
                  >
                    <circle cx="210" cy="190" r="18" fill="#16a34a" />
                    <circle cx="210" cy="190" r="13" fill="white" />
                    <circle cx="210" cy="190" r="7" fill="#16a34a" />
                    <polygon points="210,212 202,200 218,200" fill="#16a34a" />
                  </motion.g>

                  {/* Pin 3 - Amber / Moderate Risk */}
                  <motion.g
                    style={{ filter: "drop-shadow(0 6px 10px rgba(245,158,11,0.45))" }}
                    initial={{ y: -40, opacity: 0, scale: 0.4 }}
                    animate={{ y: 0, opacity: 1, scale: 1 }}
                    transition={{ delay: 0.9, duration: 0.5, type: "spring", stiffness: 300, damping: 12 }}
                  >
                    <circle cx="270" cy="110" r="18" fill="#f59e0b" />
                    <circle cx="270" cy="110" r="13" fill="white" />
                    <circle cx="270" cy="110" r="7" fill="#f59e0b" />
                    <polygon points="270,132 262,120 278,120" fill="#f59e0b" />
                  </motion.g>

                  {/* Pulse rings — bigger, faster, double rings per pin */}
                  <circle cx="130" cy="120" r="18" fill="none" stroke="#2f6df6" strokeWidth="3">
                    <animate attributeName="r" values="18;44;18" dur="1.5s" repeatCount="indefinite" />
                    <animate attributeName="opacity" values="0.8;0;0.8" dur="1.5s" repeatCount="indefinite" />
                  </circle>
                  <circle cx="130" cy="120" r="18" fill="none" stroke="#2f6df6" strokeWidth="2">
                    <animate attributeName="r" values="18;32;18" dur="1.5s" begin="0.35s" repeatCount="indefinite" />
                    <animate attributeName="opacity" values="0.5;0;0.5" dur="1.5s" begin="0.35s" repeatCount="indefinite" />
                  </circle>

                  <circle cx="210" cy="190" r="18" fill="none" stroke="#16a34a" strokeWidth="3">
                    <animate attributeName="r" values="18;44;18" dur="1.5s" begin="0.2s" repeatCount="indefinite" />
                    <animate attributeName="opacity" values="0.8;0;0.8" dur="1.5s" begin="0.2s" repeatCount="indefinite" />
                  </circle>
                  <circle cx="210" cy="190" r="18" fill="none" stroke="#16a34a" strokeWidth="2">
                    <animate attributeName="r" values="18;32;18" dur="1.5s" begin="0.55s" repeatCount="indefinite" />
                    <animate attributeName="opacity" values="0.5;0;0.5" dur="1.5s" begin="0.55s" repeatCount="indefinite" />
                  </circle>

                  <circle cx="270" cy="110" r="18" fill="none" stroke="#f59e0b" strokeWidth="3">
                    <animate attributeName="r" values="18;44;18" dur="1.5s" begin="0.4s" repeatCount="indefinite" />
                    <animate attributeName="opacity" values="0.8;0;0.8" dur="1.5s" begin="0.4s" repeatCount="indefinite" />
                  </circle>
                  <circle cx="270" cy="110" r="18" fill="none" stroke="#f59e0b" strokeWidth="2">
                    <animate attributeName="r" values="18;32;18" dur="1.5s" begin="0.75s" repeatCount="indefinite" />
                    <animate attributeName="opacity" values="0.5;0;0.5" dur="1.5s" begin="0.75s" repeatCount="indefinite" />
                  </circle>

                  {/* Property popup card - Pin 1 */}
                  <motion.g
                    initial={{ opacity: 0, scale: 0.6, y: 12 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    transition={{ delay: 0.7, duration: 0.45, type: "spring", stiffness: 280, damping: 16 }}
                  >
                    <rect x="50" y="48" width="130" height="62" rx="10" fill="white" style={{ filter: "drop-shadow(0 6px 18px rgba(15,23,42,0.18))" }} />
                    <text x="63" y="68" fontSize="9" fontWeight="700" fill="#1e293b">Oak Creek Drive</text>
                    <text x="63" y="80" fontSize="8" fill="#64748b">$480,000 · 3bd/2ba</text>
                    <rect x="63" y="88" width="38" height="13" rx="6" fill="#dcfce7" />
                    <text x="70" y="98" fontSize="7.5" fontWeight="600" fill="#16a34a">Low Risk</text>
                    <rect x="107" y="88" width="44" height="13" rx="6" fill="#dbeafe" />
                    <text x="112" y="98" fontSize="7.5" fontWeight="600" fill="#2f6df6">Fit: 92/100</text>
                  </motion.g>

                  {/* Property popup card - Pin 2 */}
                  <motion.g
                    initial={{ opacity: 0, scale: 0.6, y: 12 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    transition={{ delay: 1.0, duration: 0.45, type: "spring", stiffness: 280, damping: 16 }}
                  >
                    <rect x="130" y="200" width="128" height="62" rx="10" fill="white" style={{ filter: "drop-shadow(0 6px 18px rgba(15,23,42,0.18))" }} />
                    <text x="143" y="220" fontSize="9" fontWeight="700" fill="#1e293b">Maple Ridge Blvd</text>
                    <text x="143" y="232" fontSize="8" fill="#64748b">$620,000 · 4bd/3ba</text>
                    <rect x="143" y="240" width="38" height="13" rx="6" fill="#dcfce7" />
                    <text x="150" y="250" fontSize="7.5" fontWeight="600" fill="#16a34a">Low Risk</text>
                    <rect x="187" y="240" width="44" height="13" rx="6" fill="#dbeafe" />
                    <text x="192" y="250" fontSize="7.5" fontWeight="600" fill="#2f6df6">Fit: 87/100</text>
                  </motion.g>

                  {/* Property popup card - Pin 3 */}
                  <motion.g
                    initial={{ opacity: 0, scale: 0.6, y: 12 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    transition={{ delay: 1.3, duration: 0.45, type: "spring", stiffness: 280, damping: 16 }}
                  >
                    <rect x="290" y="48" width="128" height="62" rx="10" fill="white" style={{ filter: "drop-shadow(0 6px 18px rgba(15,23,42,0.18))" }} />
                    <text x="303" y="68" fontSize="9" fontWeight="700" fill="#1e293b">Westover Hills Rd</text>
                    <text x="303" y="80" fontSize="8" fill="#64748b">$1,793,000 · 3bd/3ba</text>
                    <rect x="303" y="88" width="52" height="13" rx="6" fill="#fef3c7" />
                    <text x="307" y="98" fontSize="7.5" fontWeight="600" fill="#b45309">Moderate Risk</text>
                    <rect x="361" y="88" width="44" height="13" rx="6" fill="#dbeafe" />
                    <text x="366" y="98" fontSize="7.5" fontWeight="600" fill="#2f6df6">Fit: 79/100</text>
                  </motion.g>

                  {/* Subtle grid overlay for map texture */}
                  <pattern id="grid" width="20" height="20" patternUnits="userSpaceOnUse">
                    <path d="M 20 0 L 0 0 0 20" fill="none" stroke="#c5d8ea" strokeWidth="0.3" />
                  </pattern>
                  <rect width="500" height="320" fill="url(#grid)" opacity="0.4" />
                </svg>

                {/* Legend */}
                <div className="absolute bottom-3 right-3 flex flex-col gap-1.5 rounded-xl bg-white/90 px-3 py-2 shadow-sm backdrop-blur-sm border border-slate-100">
                  <div className="flex items-center gap-1.5">
                    <span className="h-2.5 w-2.5 rounded-full bg-[#2f6df6]" />
                    <span className="text-[10px] font-medium text-slate-600">Best Match</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <span className="h-2.5 w-2.5 rounded-full bg-[#16a34a]" />
                    <span className="text-[10px] font-medium text-slate-600">Low Risk</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <span className="h-2.5 w-2.5 rounded-full bg-[#f59e0b]" />
                    <span className="text-[10px] font-medium text-slate-600">Moderate Risk</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* 2 */}
          <div className="mb-28 grid items-center gap-14 md:grid-cols-2">
            <div className="order-2 md:order-1 w-full rounded-[30px] border border-slate-100 bg-white p-8 shadow-[0_20px_55px_rgba(15,23,42,0.08)]">
              <div className="space-y-5">
                <AnimatedBars />
                <div
                  className="rounded-xl p-4 text-center text-sm font-semibold"
                  style={{ background: "#eef2ff", color: "#6366f1" }}
                >
                  Goal Progress: $50,000 Down Payment
                </div>
              </div>
            </div>

            <div className="order-1 md:order-2 space-y-5">
              <div
                className="inline-flex rounded-2xl p-3 text-white shadow-md"
                style={{ background: "#6366f1" }}
              >
                <Calculator className="h-7 w-7" />
              </div>
              <h3 className="text-3xl font-bold text-slate-900">
                Plan Smarter with BudsHub
              </h3>
              <div className="space-y-3">
                <p className="font-semibold text-slate-800">
                  💡 Visualize Your Savings Goals
                </p>
                <p className="text-sm text-slate-500">
                  Use our savings calculator to estimate how much you need. Set
                  a goal, pick a timeframe, and track your monthly targets.
                </p>
                <p className="pt-2 font-semibold text-slate-800">
                  📉 Master Your Financial Health
                </p>
                <p className="text-sm text-slate-500">
                  Analyze your DTI, loans, and spending habits. Get a clearer
                  picture of what you can afford—and what to adjust.
                </p>
              </div>
            </div>
          </div>

          {/* 3 */}
          <div className="mb-28 grid items-center gap-14 md:grid-cols-2">
            <div className="space-y-5">
              <div
                className="inline-flex rounded-2xl p-3 text-white shadow-md"
                style={{ background: "#059669" }}
              >
                <TrendingUp className="h-7 w-7" />
              </div>
              <h3 className="text-3xl font-bold text-slate-900">
                Track Property Value
              </h3>
              <p className="italic text-slate-500">View Market Trends Over Time.</p>
              <p className="text-sm leading-relaxed text-slate-500">
                Enter any address to see property value changes over time.
                Instantly view price trends for the past 6 months to 10 years.
              </p>
            </div>

            <div
              className="w-full rounded-[30px] p-8 text-white shadow-[0_20px_55px_rgba(6,78,59,0.22)]"
              style={{ background: "#064e3b" }}
            >
              <div className="mb-4 flex items-center justify-between">
                <span className="text-sm" style={{ color: "#6ee7b7" }}>
                  Market Performance
                </span>
                <span
                  className="text-xs font-mono"
                  style={{ color: "#34d399" }}
                >
                  LIVE DATA
                </span>
              </div>
              <div className="mb-6 text-3xl font-bold text-white">
                +12.4%
                <TrendingUp
                  className="ml-2 inline h-6 w-6"
                  style={{ color: "#34d399" }}
                />
              </div>
              <AnimatedChart />
            </div>
          </div>

          {/* 4 */}
          <div className="mb-28 grid items-center gap-14 md:grid-cols-2">
            <div className="order-2 md:order-1 flex justify-center">
              <RoundUpCounter />
            </div>

            <div className="order-1 md:order-2 space-y-5">
              <div
                className="inline-flex rounded-2xl p-3 text-white shadow-md"
                style={{ background: "#f59e0b" }}
              >
                <PiggyBank className="h-7 w-7" />
              </div>
              <h3 className="text-3xl font-bold text-slate-900">RoundUpBuddy</h3>
              <p className="font-semibold" style={{ color: "#f59e0b" }}>
                Save spare change, grow real wealth.
              </p>

              <ul className="space-y-3">
                {[
                  "Connect your bank securely",
                  "Grocery trips, gas, dining—every cent counts",
                  "Round up every purchase to the nearest dollar",
                  "Earn without even thinking about it",
                ].map((t) => (
                  <li
                    key={t}
                    className="flex items-start gap-3 text-sm text-slate-600"
                  >
                    <CheckCircle2
                      className="mt-0.5 h-5 w-5 shrink-0"
                      style={{ color: "#f59e0b" }}
                    />
                    {t}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* 5 */}
          <div className="grid items-center gap-14 md:grid-cols-2">
            <div className="space-y-5">
              <div
                className="inline-flex rounded-2xl p-3 text-white shadow-md"
                style={{ background: "#7c3aed" }}
              >
                <Activity className="h-7 w-7" />
              </div>
              <h3 className="text-3xl font-bold text-slate-900">
                Track Your Loan
              </h3>
              <p className="text-slate-500">
                Own your progress with real-time data.
              </p>
              <div className="space-y-2 text-sm text-slate-500">
                <p>
                  Securely link your mortgage or loan account to sync real-time
                  data.
                </p>
                <p>
                  View your current balance, interest rate, and monthly payments
                  all in one place.
                </p>
              </div>
            </div>

            <LoanTrackerCard />
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="relative overflow-hidden bg-white py-24 text-center">
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          <Blob className="absolute top-[5%] left-[3%] h-56 w-56 opacity-[0.08]" style={{ color: "#2f6df6" }} />
          <Blob className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-80 w-80 opacity-[0.04]" style={{ color: "#6366f1" }} />
          <Blob className="absolute bottom-[5%] right-[3%] h-56 w-56 opacity-[0.10]" style={{ color: "#f6b443" }} />
        </div>

        <div className="relative z-10 px-4">
          <div className="mx-auto max-w-3xl rounded-[32px] border border-slate-100 bg-[#f8fbff] px-6 py-14 shadow-[0_18px_45px_rgba(15,23,42,0.06)]">
            <PawPrint
              className="mx-auto mb-4 h-8 w-8 opacity-30"
              style={{ color: "#2f6df6" }}
            />
            <h2 className="mb-4 text-3xl font-bold text-slate-900">
              Ready to start your journey?
            </h2>
            <p className="mx-auto mb-8 max-w-xl text-slate-500">
              Start with a quick financial quiz and let BudgetBuddy guide you
              toward smarter property decisions.
            </p>
            <Link to="/fpq">
              <button
                className="rounded-full px-12 py-4 text-lg font-semibold text-white shadow-[0_16px_30px_rgba(47,109,246,0.22)] transition-all duration-200 hover:-translate-y-0.5 hover:opacity-95"
                style={{
                  background:
                    "linear-gradient(135deg, #2f6df6 0%, #1f5be0 100%)",
                }}
              >
                Get Started Now
              </button>
            </Link>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-slate-100 bg-white px-4 pt-16 pb-8">
        <div className="mx-auto mb-12 grid max-w-7xl grid-cols-1 gap-12 md:grid-cols-4">
          <div className="space-y-5">
            <h3 className="text-2xl font-bold text-slate-900">
              Budget<span className="text-[#2f6df6]">Buddy</span> 🐶
            </h3>
            <div className="flex gap-4 text-slate-400">
              <Facebook className="h-5 w-5 cursor-pointer transition-colors hover:text-blue-600" />
              <Twitter className="h-5 w-5 cursor-pointer transition-colors hover:text-blue-400" />
              <Instagram className="h-5 w-5 cursor-pointer transition-colors hover:text-pink-500" />
              <Linkedin className="h-5 w-5 cursor-pointer transition-colors hover:text-blue-700" />
            </div>
          </div>

          {[
            {
              title: "Company Info",
              links: ["Contact Us", "About Us", "Blog", "FAQs"],
            },
            {
              title: "Help",
              links: [
                "Help Center",
                "How BudgetBuddy Works?",
                "Security Practices",
                "Editorial Guidelines",
              ],
            },
            {
              title: "Legal",
              links: [
                "Privacy Policy",
                "TX Privacy Policy",
                "Terms of Service",
                "Data Preferences",
              ],
            },
          ].map(({ title, links }) => (
            <div key={title}>
              <h4 className="mb-5 text-xs font-bold uppercase tracking-widest text-slate-900">
                {title}
              </h4>
              <ul className="space-y-3 text-sm text-slate-500">
                {links.map((l) => (
                  <li key={l}>
                    <a href="#" className="transition-colors hover:text-blue-600">
                      {l}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mx-auto max-w-7xl border-t border-slate-100 pt-8 text-center text-xs text-slate-400">
          © 2026 BudgetBuddy. All rights reserved.
        </div>
      </footer>
    </div>
  );
}