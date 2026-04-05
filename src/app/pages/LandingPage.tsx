import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Button } from "../components/ui/button";
import {FooterColumn} from "../components/ui/footer-column.tsx";
import { FeatureBlock } from "../components/ui/feature-block";
import { SocialIcon } from "../components/ui/social-icon";
import { 
  Calculator, 
  Search, 
  Home as HomeIcon, 
  ArrowRight, 
  LogIn, 
  TrendingUp, 
  PiggyBank, 
import { motion, useInView, useScroll, useTransform } from "framer-motion";
import { useRef, useState, useEffect } from "react";
import backgroundImg from "../assets/background-w-house.png";
import dwlloLogo from "../assets/dwllo-logo.png";
import {
  Calculator,
  Search,
  Home as HomeIcon,
  ArrowRight,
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

// Animation Variants
const fadeIn = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8 } }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15
    }
  }
};

/* ── Color palette derived from cloud image ──
   Sky top:     #c8dff0  (pale blue)
   Sky mid:     #dce9f5  (lighter blue-white)
   Cloud white: #f4f8fc
   Horizon:     #e8f0f8
   Accent blue: var(--accent-blue)  (deeper sky)
   Text dark:   #1a2e3f
*/

/* ─── HeartClickAnimation ─── */
function HeartClickAnimation() {
  const [liked, setLiked] = useState(false);
  const [phase, setPhase] = useState<"idle" | "moving" | "clicking" | "done">("idle");

  useEffect(() => {
    const t1 = setTimeout(() => setPhase("moving"), 1200);
    const t2 = setTimeout(() => setPhase("clicking"), 2000);
    const t3 = setTimeout(() => {
      setLiked(true);
      setPhase("done");
    }, 2300);
    const t4 = setTimeout(() => {
      setLiked(false);
      setPhase("idle");
    }, 4800);
    return () => [t1, t2, t3, t4].forEach(clearTimeout);
  }, [phase === "idle" ? "idle" : undefined]);

  useEffect(() => {
    if (phase !== "idle") return;
    const t = setTimeout(() => setPhase("moving"), 1200);
    return () => clearTimeout(t);
  }, [phase]);

  return (
    <div className="absolute top-3 right-3">
      <motion.div
        className="flex h-8 w-8 items-center justify-center rounded-full shadow-md"
        animate={{
          backgroundColor: "#ffffff",
          scale: phase === "clicking" ? 0.85 : liked ? [1, 1.3, 1] : 1,
        }}
        transition={{ duration: 0.25 }}
      >
        <motion.span
          className="text-sm"
          animate={{ scale: liked ? [1, 1.4, 1] : 1 }}
          transition={{ duration: 0.3 }}
        >
          {liked ? "♥️" : "🤍"}
        </motion.span>
      </motion.div>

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
            ? { opacity: 0 }
            : { opacity: 0, x: 18, y: 18 }
        }
        transition={{ duration: 0.35 }}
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
              transition={{ duration: 0.5 }}
            />
          ))}
        </div>
      )}
    </div>
  );
}

/* ─── Count hooks ─── */
function useCountUpLoop(
  target: number,
  decimals = 0,
  duration = 2,
  delay = 0.3,
  pauseAt = 2,
  resetDuration = 0.8
) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });
  const [value, setValue] = useState(0);
  const loopRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const runCycle = () => {
    const startTime = performance.now();
    const countUp = (now: number) => {
      const elapsed = (now - startTime) / 1000;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(parseFloat((eased * target).toFixed(decimals)));
      if (progress < 1) requestAnimationFrame(countUp);
      else {
        setValue(target);
        loopRef.current = setTimeout(() => {
          const downStart = performance.now();
          const countDown = (now2: number) => {
            const el = (now2 - downStart) / 1000;
            const prog = Math.min(el / resetDuration, 1);
            setValue(parseFloat((target * (1 - (1 - Math.pow(1 - prog, 2)))).toFixed(decimals)));
            if (prog < 1) requestAnimationFrame(countDown);
            else {
              setValue(0);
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

/* ─── RoundUpCounter ─── */
function RoundUpCounter() {
  const { ref, value } = useCountUpLoop(342000, 0, 2, 0, 1.5, 1.0);
  return (
    <div ref={ref} className="relative h-56 w-56">
      <motion.div
        className="absolute inset-0 rounded-full"
        style={{ background: "#deeaf5" }}
        animate={{ scale: [1, 1.06, 1], opacity: [0.2, 0.35, 0.2] }}
        transition={{ duration: 2.5, repeat: Infinity }}
      />
      <svg className="absolute inset-0 h-full w-full -rotate-90" viewBox="0 0 100 100">
        <circle cx="50" cy="50" r="46" fill="none" stroke="#b8d4ea" strokeWidth="4" />
        <motion.circle
          cx="50" cy="50" r="46" fill="none" stroke="var(--accent-blue)"
          strokeWidth="4" strokeLinecap="round" strokeDasharray="289"
          animate={{ strokeDashoffset: 289 - (value / 1240.85) * 289 }}
          transition={{ duration: 0.05 }}
        />
      </svg>
      <div className="relative flex h-full w-full flex-col items-center justify-center rounded-full bg-white shadow-[0_20px_50px_rgba(90,143,187,0.18)]">
        <p className="mb-1 text-xs text-slate-400">Total Saved</p>
        <p className="text-3xl font-bold" style={{ color: "var(--accent-blue)" }}>
          ${value.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
        </p>
        <span className="mt-2 text-lg">🏡</span>
      </div>
    </div>
  );
}

/* ─── LoanTrackerCard ─── */
function LoanTrackerCard() {
  const { ref, value: balance } = useCountUpLoop(342000, 0, 2, 0.2, 2.5, 1.0);
  const { ref: ref2, value: rate } = useCountUpLoop(4.2, 1, 1.8, 0.4, 2.5, 1.0);
  const { ref: ref3, value: monthly } = useCountUpLoop(2100, 0, 1.8, 0.5, 2.5, 1.0);
  return (
    // Base Layer: Deep technical background
    <div className="bg-[#0a1128] text-slate-200 selection:bg-blue-600/30 overflow-hidden font-sans">
      
      {/* BACKGROUND EFFECTS: Multi-layered floating light and texture */}
      <div className="fixed inset-0 z-0 opacity-[0.15]" style={{ backgroundImage: "url('/img/dot-grid.png')" }}></div> {/* Optional dot grid texture */}
      
      {/* Large pulsing cyan/blue blobs */}
      <motion.div 
        animate={{ scale: [1, 1.1, 1], opacity: [0.1, 0.2, 0.1] }} 
        transition={{ duration: 20, repeat: Infinity }} 
        className="fixed -top-1/4 -left-1/4 w-[150vw] h-[150vh] rounded-full bg-cyan-600/10 blur-[200px] -z-10" 
      />
      <motion.div 
        animate={{ scale: [1.1, 1, 1.1], opacity: [0.15, 0.1, 0.15] }} 
        transition={{ duration: 15, delay: 5, repeat: Infinity }} 
        className="fixed -bottom-1/4 -right-1/4 w-[120vw] h-[120vh] rounded-full bg-blue-700/10 blur-[200px] -z-10" 
      />

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 px-4 text-center">
        <motion.div 
          initial="hidden"
          animate="visible"
          variants={fadeIn}
          className="max-w-4xl mx-auto"
        >
          <span className="inline-block px-4 py-1.5 mb-6 text-sm font-medium tracking-wider text-cyan-400 uppercase bg-cyan-950 rounded-full border border-cyan-800">
            The Future of Home Buying
          </span>
          <h1 className="text-5xl md:text-7xl font-extrabold text-white mb-6 tracking-tight">
            Budget<span className="text-blue-500">Buddy</span>
          </h1>
          <p className="text-xl md:text-2xl text-slate-400 mb-10 max-w-2xl mx-auto leading-relaxed">
            Your Ultimate Property Investment Companion. Smarter tools for your biggest life milestone.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Link to="/quiz">
              <Button size="lg" 
                className="text-lg px-8 py-7 rounded-xl shadow-xl hover:scale-105 transition-transform"
              >
                Start Your Financial Profile
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
            </Link>
            <Link to="/login">
              <Button variant="ghost" size="lg" className="h-14 px-8 rounded-2xl text-slate-200 hover:bg-slate-800 flex gap-2 border border-slate-700">
                <LogIn className="w-5 h-5" />
                Log In
              </Button>
            </Link>
    <div ref={ref} className="w-full rounded-[30px] p-10 text-white shadow-[0_20px_55px_rgba(26,46,63,0.18)]"
      style={{ background: "#1a2e3f" }}>
      <div className="space-y-7">
        <div>
          <p className="mb-1 text-xs text-slate-400">Remaining Balance</p>
          <p className="font-mono text-4xl font-bold">
            ${balance.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
          </p>
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div className="rounded-2xl p-4" style={{ background: "#243850" }}>
            <p className="mb-1 text-xs text-slate-400">Interest Rate</p>
            <p ref={ref2} className="text-xl font-bold">{rate.toFixed(1)}%</p>
          </div>
          <div className="rounded-2xl p-4" style={{ background: "#243850" }}>
            <p className="mb-1 text-xs text-slate-400">Monthly Pay</p>
            <p ref={ref3} className="text-xl font-bold">${monthly.toLocaleString("en-US")}</p>
          </div>
        </motion.div>
      </section>

      {/* How It Works Steps */}
      <section className="relative z-10 max-w-7xl mx-auto py-32 px-4">
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={fadeIn}
          className="text-center mb-20"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-white tracking-tight">Buy Smarter. Stress Less.</h2>
          <p className="mt-4 text-slate-400">Three simple steps to financial clarity.</p>
        </motion.div>

        <motion.div 
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-3 gap-12"
        >
          {[
            { icon: <Calculator />, color: "bg-blue-950 text-blue-400 border border-blue-800", title: "1. Take the Quiz", desc: "Complete a short quiz about your income, debts, and goals." },
            { icon: <HomeIcon />, color: "bg-emerald-950 text-emerald-400 border border-emerald-800", title: "2. Discover Matches", desc: "Browse properties that specifically fit your unique financial health." },
            { icon: <Search />, color: "bg-purple-950 text-purple-400 border border-purple-800", title: "3. Track Savings", desc: "Watch your progress in real-time as you save for your down payment." }
          ].map((item, idx) => (
            <motion.div key={idx} variants={fadeIn} className="group p-8 rounded-3xl border border-slate-800 bg-slate-900 hover:border-blue-700 hover:bg-blue-950/30 transition-all text-center">
              <div className={`w-16 h-16 ${item.color} rounded-2xl flex items-center justify-center mb-6 mx-auto group-hover:scale-110 group-hover:shadow-[0_0_20px] transition-all`}>
                {item.icon}
              </div>
              <h3 className="text-xl font-bold mb-3 text-white tracking-tight">{item.title}</h3>
              <p className="text-slate-400 leading-relaxed">{item.desc}</p>
            </motion.div>
          ))}
        </motion.div>
        </div>
      </div>
    </div>
  );
}

/* ─── AnimatedChart ─── */
function AnimatedChart() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });
  const [cycle, setCycle] = useState(0);
  useEffect(() => {
    if (!isInView) return;
    const interval = setInterval(() => setCycle((c) => c + 1), 4200);
    return () => clearInterval(interval);
  }, [isInView]);
  return (
    <div ref={ref} className="h-28 rounded-bl border-b border-l" style={{ borderColor: "#3a6490" }}>
      <svg className="h-full w-full" viewBox="0 0 100 50" overflow="visible">
        <motion.path key={`fill-${cycle}`} d="M0,45 Q25,40 50,20 T100,5 L100,50 L0,50 Z"
          fill="url(#chartGrad2)" initial={{ opacity: 0 }}
          animate={{ opacity: [0, 1, 1, 0] }} transition={{ duration: 4.0, times: [0, 0.35, 0.85, 1] }} />
        <defs>
          <linearGradient id="chartGrad2" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#7ec8e3" stopOpacity="0.3" />
            <stop offset="100%" stopColor="#7ec8e3" stopOpacity="0" />
          </linearGradient>
        </defs>
        <motion.path key={`line-${cycle}`} d="M0,45 Q25,40 50,20 T100,5" fill="none"
          stroke="#7ec8e3" strokeWidth="2.5" strokeLinecap="round"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: [0, 1, 1, 0], opacity: [1, 1, 1, 0] }}
          transition={{ duration: 4.0, times: [0, 0.35, 0.85, 1] }} />
        <motion.circle key={`dot-${cycle}`} cx="100" cy="5" r="2" fill="#7ec8e3"
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: [0, 0, 1, 1, 0], scale: [0, 0, 1, 1, 0] }}
          transition={{ duration: 4.0, times: [0, 0.33, 0.38, 0.85, 1] }} />
      </svg>
    </div>
  );
}

/* ─── AnimatedBars ─── */
function AnimatedBars() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });
  const [cycle, setCycle] = useState(0);
  useEffect(() => {
    if (!isInView) return;
    const interval = setInterval(() => setCycle((c) => c + 1), 4200);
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
        <motion.div key={`${cycle}-${i}`} className="w-full rounded-t-lg"
          style={{ background: `rgba(126,200,227,${0.2 + i * 0.2})` }}
          initial={{ height: 0 }}
          animate={{ height: [`0%`, `${bar.heightPct}%`, `${bar.heightPct}%`, `0%`] }}
          transition={{ duration: 4.0, times: [0, 0.25, 0.75, 1], delay: bar.delay }} />
      ))}
    </div>
  );
}

/* ─── Stats section ─── */
function StatsSection() {
  const { ref: r1, value: v1 } = useCountUp(12400, 0, 2, 0.2);
  const { ref: r2, value: v2 } = useCountUp(98, 0, 1.8, 0.4);
  const { ref: r3, value: v3 } = useCountUp(4200, 0, 2, 0.3);
  return (
    <section className="py-20" style={{ background: "linear-gradient(180deg, #e8f2fb 0%, #ddeaf6 100%)" }}>
      <div className="mx-auto max-w-5xl px-4">
        <div className="grid grid-cols-1 gap-12 text-center md:grid-cols-3">
          {[
            { ref: r1, value: `${v1.toLocaleString()}+`, label: "Homes Analyzed", sub: "Across Texas markets" },
            { ref: r2, value: `${v2}%`, label: "Match Accuracy", sub: "Personalized to your finances" },
            { ref: r3, value: `${v3.toLocaleString()}+`, label: "Happy Homeowners", sub: "And counting" },
          ].map(({ ref, value, label, sub }) => (
            <div key={label} ref={ref} className="space-y-2">
              <div className="font-display text-5xl font-light" style={{ fontFamily: "'Cormorant Garamond', serif", color: "#1a2e3f" }}>
                {value}
              </div>
              <div className="text-sm font-medium uppercase tracking-widest" style={{ color: "#3a6490" }}>{label}</div>
              <div className="text-xs" style={{ color: "#7a9ab8" }}>{sub}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─────────────────────────────────────────────────────────────
   MAIN LANDING PAGE
───────────────────────────────────────────────────────────── */
export function LandingPage() {
  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ["start start", "end start"] });
  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "20%"]);

  return (
    <div className="overflow-x-hidden" style={{ fontFamily: "var(--font-family)", background: "var(--page-bg-gradient)" }}>
      {/* ── NAV ── */}
      <nav
        className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-8 py-5"
        style={{
          background: "rgba(200,223,240,0.18)",
          backdropFilter: "blur(20px)",
          borderBottom: "1px solid rgba(255,255,255,0.25)",
        }}
      >
        {/* Logo image in nav */}
        <Link to="/">
          <img
            src={dwlloLogo}
            alt="dwllo"
            className="h-8 select-none"
            style={{ filter: "drop-shadow(0 1px 8px rgba(26,46,63,0.20))" }}
          />
        </Link>

        <div className="hidden md:flex items-center gap-8 text-sm font-light" style={{ color: "rgba(255,255,255,0.80)" }}>
          <Link to="/properties" className="transition-colors hover:text-white">Properties</Link>
          <Link to="/risk" className="transition-colors hover:text-white">Risk Analysis</Link>
          <Link to="/savings" className="transition-colors hover:text-white">Savings Tracker</Link>
        </div>

        <div className="flex items-center gap-4">
          <Link to="/login" className="text-sm font-light transition-colors hover:text-white" style={{ color: "rgba(255,255,255,0.78)" }}>
            Log In
          </Link>
          <Link to="/fpq">
            <button
              className="rounded-full px-5 py-2 text-sm font-medium text-white transition-all hover:brightness-110 hover:-translate-y-px"
              style={{ background: "rgba(255,255,255,0.22)", border: "1px solid rgba(255,255,255,0.40)", backdropFilter: "blur(8px)" }}
            >
              Get Started
            </button>
          </Link>
        </div>
      </nav>

      {/* ── HERO ── */}
      <section
        ref={heroRef}
        className="relative min-h-screen flex items-center overflow-hidden"
        style={{
          backgroundImage: `url(${backgroundImg})`,
          backgroundSize: "cover",
          backgroundPosition: "center top",
          backgroundRepeat: "no-repeat",
        }}
      >
        {/* Parallax overlay */}
        <motion.div
          className="absolute inset-0 pointer-events-none"
          style={{
            y: bgY,
            background: "radial-gradient(ellipse 120% 55% at 50% 0%, rgba(200,223,240,0.08) 0%, transparent 70%)",
          }}
        />

        {/* Left-side scrim so text pops without darkening the house/clouds */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background: "linear-gradient(to right, rgba(26,46,63,0.38) 0%, rgba(26,46,63,0.18) 40%, transparent 65%)",
          }}
        />

        {/* Bottom vignette */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background: "linear-gradient(to bottom, transparent 40%, rgba(26,46,63,0.10) 100%)",
          }}
        />

        {/* Film grain */}
        <svg className="absolute inset-0 w-full h-full pointer-events-none opacity-[0.06] mix-blend-overlay" style={{ zIndex: 20 }}>
          <filter id="grain">
            <feTurbulence type="fractalNoise" baseFrequency="0.68" numOctaves="4" stitchTiles="stitch" />
            <feColorMatrix type="saturate" values="0" />
          </filter>
          <rect width="100%" height="100%" filter="url(#grain)" />
        </svg>

        <div className="relative z-10 mx-auto max-w-7xl w-full px-8 pt-24 pb-16">
          {/* Left-aligned hero content */}
          <motion.div
            className="max-w-xl"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.1, ease: "easeOut" }}
          >
            {/* dwllo-logo.png as the title */}
            <motion.img
              src={dwlloLogo}
              alt="dwllo"
              className="mb-8 select-none pointer-events-none"
              style={{
                width: "clamp(300px, 36vw, 580px)",
                filter: "drop-shadow(0 4px 32px rgba(26,46,63,0.22))",
              }}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.1 }}
            />

            <motion.p
              className="mb-4 tracking-[0.30em] uppercase"
              style={{ fontSize: "0.68rem", fontWeight: 300, color: "rgba(255,255,255,0.90)", letterSpacing: "0.30em", textShadow: "0 1px 12px rgba(26,46,63,0.45)" }}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 0.35 }}
            >
              Explore. Experience. Connect.
            </motion.p>

            <motion.p
              className="mb-10 max-w-sm leading-[1.85]"
              style={{ fontSize: "1.05rem", fontWeight: 300, color: "rgba(255,255,255,0.95)", textShadow: "0 1px 16px rgba(26,46,63,0.50)" }}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 0.5 }}
            >
              Find a home that fits your life — not just your budget.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.7 }}
            >
              <Link to="/fpq">
                <button
                  className="flex items-center gap-3 rounded-full px-9 py-4 text-sm tracking-wider uppercase transition-all hover:brightness-110 hover:-translate-y-0.5 shadow-lg"
                  style={{
                    fontWeight: 400,
                    background: "rgba(255,255,255,0.95)",
                    color: "#1a2e3f",
                    letterSpacing: "0.12em",
                    boxShadow: "0 8px 32px rgba(26,46,63,0.18)",
                  }}
                >
                  Get Started
                  <ArrowRight className="h-4 w-4" />
                </button>
              </Link>
            </motion.div>
          </motion.div>
        </div>

        {/* scroll indicator */}
        <motion.div
          className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <div className="h-8 w-px" style={{ background: "rgba(255,255,255,0.35)" }} />
          <span style={{ fontSize: "0.65rem", letterSpacing: "0.25em", color: "rgba(255,255,255,0.50)" }} className="uppercase">Scroll</span>
        </motion.div>
      </section>

      {/* ── STATS ── */}
      <StatsSection />

      {/* ── HOW IT WORKS ── */}
      <section className="py-28 px-4" style={{ background: "#f0f7fd" }}>
        <div className="mx-auto max-w-6xl">
          <motion.div className="mb-20 text-center"
            initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }} transition={{ duration: 0.8 }}>
            <p className="text-xs tracking-[0.3em] uppercase mb-4" style={{ color: "#7a9ab8" }}>The Process</p>
            <h2 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "clamp(5rem, 12vw, 10rem)", fontWeight: 300, lineHeight: 1.1, color: "#1a2e3f" }}>
              Buy Smarter.<br /><em>Stress Less.</em>
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {[
              { icon: <Calculator className="h-6 w-6" />, num: "01", title: "Take a Quick Financial Quiz", desc: "A short quiz about your income, debts, and savings goals helps us understand exactly where you stand." },
              { icon: <HomeIcon className="h-6 w-6" />, num: "02", title: "Discover Your Matches", desc: "Browse properties curated specifically to your unique financial health — no noise, only fits." },
              { icon: <Search className="h-6 w-6" />, num: "03", title: "Track Your Savings", desc: "Watch your progress in real-time as you save toward your dream down payment." },
            ].map(({ icon, num, title, desc }, i) => (
              <motion.div key={num}
                initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }} transition={{ duration: 0.7, delay: i * 0.15 }}
                className="group relative rounded-3xl p-8 transition-all hover:-translate-y-1"
                style={{ background: "rgba(255,255,255,0.85)", border: "1px solid rgba(90,143,187,0.12)", backdropFilter: "blur(10px)", boxShadow: "0 4px 24px rgba(90,143,187,0.08)" }}
              >
                <div className="mb-6 flex items-start justify-between">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl text-white" style={{ background: "var(--accent-blue)" }}>
                    {icon}
                  </div>
                  <span className="text-5xl font-light" style={{ fontFamily: "'Cormorant Garamond', serif", color: "#c8dff0" }}>{num}</span>
                </div>
                <h3 className="mb-3 text-lg font-medium leading-snug" style={{ color: "#1a2e3f" }}>{title}</h3>
                <p className="text-sm font-light leading-relaxed" style={{ color: "#5a7a96" }}>{desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* WHAT WE OFFER */}
      <section className="relative z-10 py-32 border-y border-slate-800">
        <div className="max-w-7xl mx-auto px-4">
          <motion.div 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center mb-24"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4 tracking-tight">What We Offer</h2>
            <div className="w-20 h-1.5 bg-blue-600 mx-auto rounded-full"></div>
          </motion.div>
      {/* ── WHAT WE OFFER ── */}
      <section className="py-24 px-4" style={{ background: "linear-gradient(180deg, #ddeaf6 0%, #f0f7fd 100%)" }}>
        <div className="mx-auto max-w-6xl">
          <motion.div className="mb-20 text-center"
            initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}>
            <p className="text-xs tracking-[0.3em] uppercase mb-4" style={{ color: "#7a9ab8" }}>Features</p>
            <h2 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "clamp(2.5rem, 5vw, 4rem)", fontWeight: 300, color: "#1a2e3f" }}>
              What We Offer
            </h2>
            <div className="mx-auto mt-4 h-px w-16" style={{ background: "var(--accent-blue)" }} />
          </motion.div>

          {/* Feature 1: Perfect Home Match */}
          <FeatureBlock 
            icon={<Search className="w-8 h-8" />}
            iconBg="bg-blue-600"
            title="Find Your Perfect Home Match"
            description={[
              { icon: <MapPin className="text-blue-400 w-5 h-5 shrink-0 mt-1" />, title: "Set Your Budget", text: "Only see properties that match your real-world financial profile." },
              { icon: <ShieldCheck className="text-amber-400 w-5 h-5 shrink-0 mt-1" />, title: "Risk Insights", text: "Each listing includes a built-in risk score for peace of mind." }
            ]}
            visual={
              <div className="bg-slate-900 p-6 rounded-3xl shadow-[0_0_30px_rgba(59,130,246,0.3)] border border-slate-700">
                <div className="animate-pulse space-y-4">
                  <div className="h-4 w-2/3 bg-slate-700 rounded"></div>
                  <div className="h-48 bg-blue-950 rounded-2xl flex items-center justify-center border border-blue-800">
                    <HomeIcon className="w-12 h-12 text-blue-700" />
          {/* Feature 1 */}
          <div className="mb-28 grid items-center gap-16 md:grid-cols-2">
            <motion.div className="space-y-6"
              initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }} transition={{ duration: 0.8 }}>
              <div className="inline-flex rounded-2xl p-3 text-white" style={{ background: "var(--accent-blue)" }}>
                <Search className="h-6 w-6" />
              </div>
              <h3 className="text-3xl font-light" style={{ fontFamily: "'Cormorant Garamond', serif", color: "#1a2e3f" }}>
                Find Your Perfect Home Match
              </h3>
              <div className="space-y-5">
                {[
                  { icon: <MapPin className="h-4 w-4 mt-0.5 shrink-0" style={{ color: "var(--accent-blue)" }} />, title: "Set Your Budget & Preferences", desc: "Customize with price range, credit score, and more. Only see properties that match your financial profile." },
                  { icon: <ShieldCheck className="h-4 w-4 mt-0.5 shrink-0" style={{ color: "#3a6490" }} />, title: "Smart Match with Risk Insights", desc: "Each listing includes a built-in risk score. Compare properties with real-time analysis." },
                ].map(({ icon, title, desc }) => (
                  <div key={title} className="flex gap-4">
                    {icon}
                    <div>
                      <p className="font-medium text-sm mb-1" style={{ color: "#1a2e3f" }}>{title}</p>
                      <p className="text-xs font-light leading-relaxed" style={{ color: "#5a7a96" }}>{desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }} transition={{ duration: 0.8 }}>
              <div className="rounded-3xl overflow-hidden border shadow-2xl"
                style={{ background: "white", borderColor: "rgba(90,143,187,0.15)" }}>
                <div className="px-5 py-3 flex items-center justify-between border-b" style={{ borderColor: "rgba(90,143,187,0.12)" }}>
                  <div className="flex items-center gap-2 text-sm" style={{ color: "#3a6490" }}>
                    <MapPin className="h-3.5 w-3.5" style={{ color: "var(--accent-blue)" }} />
                    Austin, TX
                  </div>
                  <div className="flex gap-2">
                    <span className="rounded-full px-2.5 py-0.5 text-xs" style={{ background: "#e0eef8", color: "#3a6490" }}>3 Matches</span>
                    <span className="rounded-full px-2.5 py-0.5 text-xs" style={{ background: "#f0f7fd", color: "#5a7a96" }}>Budget Fit</span>
                  </div>
                </div>
                <div className="relative overflow-hidden">
                  <img src="https://royaltexan.com/wp-content/uploads/2025/03/001-15563-Republic-Ranch-Rd.webp" alt="Property" className="w-full h-44 object-cover" />
                  <HeartClickAnimation />
                  <div className="absolute bottom-3 left-3 flex items-center gap-1.5 rounded-full bg-white/90 px-3 py-1 backdrop-blur-sm shadow-sm">
                    <span className="text-xs">⚠️</span>
                    <span className="text-xs font-medium text-amber-700">Moderate Risk</span>
                  </div>
                </div>
                <div className="p-5">
                  <p className="text-sm font-medium" style={{ color: "#1a2e3f" }}>15563 Republic Ranch Rd</p>
                  <p className="text-xs mb-3" style={{ color: "#7a9ab8" }}>Austin, TX 78734</p>
                  <p className="text-xl font-light mb-3" style={{ fontFamily: "'Cormorant Garamond', serif", color: "#1a2e3f" }}>$1,793,000</p>
                  <div className="flex gap-3 text-xs mb-4" style={{ color: "#7a9ab8" }}>
                    <span>🛏 3 bed</span><span>🛁 3 bath</span><span>📐 1,781 sqft</span>
                    <span className="ml-auto rounded-full px-2 py-0.5" style={{ background: "#e0eef8", color: "#3a6490" }}>Active</span>
                  </div>
                  <div className="flex gap-2">
                    <span className="rounded-full px-3 py-1 text-xs" style={{ background: "#e0eef8", color: "#3a6490" }}>Low Risk</span>
                    <span className="rounded-full px-3 py-1 text-xs" style={{ background: "var(--sky-mid)", color: "var(--accent-blue)" }}>Good Budget Fit</span>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-3 px-5 pb-5">
                  <div className="rounded-2xl p-4" style={{ background: "#f0f7fd" }}>
                    <p className="text-xs mb-1 uppercase tracking-wide" style={{ color: "#7a9ab8" }}>Savings Goal</p>
                    <p className="text-lg font-light" style={{ fontFamily: "'Cormorant Garamond', serif", color: "#1a2e3f" }}>$50,000</p>
                  </div>
                  <div className="flex justify-between">
                    <div className="h-4 w-20 bg-emerald-950 rounded"></div>
                    <div className="h-4 w-20 bg-blue-950 rounded"></div>
                  <div className="rounded-2xl p-4" style={{ background: "#f0f7fd" }}>
                    <p className="text-xs mb-1 uppercase tracking-wide" style={{ color: "#7a9ab8" }}>Property Fit</p>
                    <p className="text-lg font-light" style={{ fontFamily: "'Cormorant Garamond', serif", color: "var(--accent-blue)" }}>89/100</p>
                  </div>
                </div>
              </div>
            }
          />

          {/* Feature 2: BudsHub */}
          <FeatureBlock 
            reverse
            icon={<Calculator className="w-8 h-8" />}
            iconBg="bg-indigo-600"
            title="Plan Smarter with BudsHub"
            description={[
              { title: "💡 Visualize Savings", text: "Set goals, pick a timeframe, and track your monthly targets easily." },
              { title: "📉 Financial Health", text: "Analyze your DTI and spending habits to see what you can truly afford." }
            ]}
            visual={
              <div className="bg-slate-900 p-8 rounded-3xl shadow-[0_0_30px_rgba(99,102,241,0.3)] border border-slate-700">
                <div className="flex justify-between items-end h-40 gap-3">
                  {[40, 60, 85, 100].map((h, i) => (
                    <motion.div 
                      key={i}
                      initial={{ height: 0 }}
                      whileInView={{ height: `${h}%` }}
                      transition={{ duration: 1, delay: i * 0.1 }}
                      className="bg-indigo-600 w-full rounded-t-xl shadow-[0_0_15px_rgba(99,102,241,0.5)]"
                    />
                  ))}
                </div>
                <div className="mt-6 p-4 bg-indigo-950 rounded-xl text-center font-bold text-indigo-300 border border-indigo-800">
                  Goal: $50,000 Down Payment
                </div>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Feature 2 */}
          <div className="mb-28 grid items-center gap-16 md:grid-cols-2">
            <motion.div className="order-2 md:order-1"
              initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }} transition={{ duration: 0.8 }}>
              <div className="rounded-3xl p-8 text-white shadow-xl" style={{ background: "#1a2e3f" }}>
                <div className="mb-6">
                  <p className="text-xs tracking-widest uppercase mb-2" style={{ color: "#7ec8e3" }}>Financial Health Score</p>
                  <p className="text-5xl font-light" style={{ fontFamily: "'Cormorant Garamond', serif", color: "#7ec8e3" }}>
                    78<span className="text-2xl">/100</span>
                  </p>
                </div>
                <AnimatedBars />
                <div className="mt-6 grid grid-cols-2 gap-4 text-sm">
                  {[["DTI Ratio", "32%"], ["Credit Score", "720"]].map(([k, v]) => (
                    <div key={k} className="rounded-xl p-3" style={{ background: "#243850" }}>
                      <p className="text-xs mb-1" style={{ color: "#7a9ab8" }}>{k}</p>
                      <p className="font-medium">{v}</p>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>

            <motion.div className="order-1 md:order-2 space-y-5"
              initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }} transition={{ duration: 0.8 }}>
              <div className="inline-flex rounded-2xl p-3 text-white" style={{ background: "#3a6490" }}>
                <ShieldCheck className="h-6 w-6" />
              </div>
            }
          />

          {/* Feature 3: Property Valuation - White Section Modified */}
          <FeatureBlock 
            icon={<TrendingUp className="w-8 h-8" />}
            iconBg="bg-emerald-600"
            title="Track Property Value"
            description={[
              { title: "Real-time Trends", text: "Enter any address to see value changes over time. View price trends from 6 months to 10 years." }
            ]}
            visual={
              // Converted to Glassmorphism
              <div className="bg-white/5 backdrop-blur-xl p-8 rounded-[2.5rem] border border-white/10 shadow-[0_0_40px_rgba(16,185,129,0.3)] relative overflow-hidden">
                <div className="flex justify-between mb-8 items-center">
                  <div>
                    <span className="text-emerald-400 font-semibold text-sm">Market Performance</span>
                    <p className="text-xs text-slate-500 font-mono">technical.data_stream::ACT</p>
                  </div>
                  <span className="px-2 py-1 bg-emerald-950 text-emerald-300 text-[10px] font-bold rounded uppercase tracking-wider border border-emerald-800">Live</span>
                </div>
                <div className="text-4xl font-bold text-white mb-6 flex items-baseline gap-2">
                  +12.4%
                  <span className="text-sm font-medium text-emerald-400">last 12 months</span>
              <h3 className="text-3xl font-light" style={{ fontFamily: "'Cormorant Garamond', serif", color: "#1a2e3f" }}>
                Master Your Financial Health
              </h3>
              <p className="italic text-sm" style={{ color: "#7a9ab8" }}>Know what you can truly afford.</p>
              <p className="text-sm font-light leading-relaxed" style={{ color: "#5a7a96" }}>
                Analyze your DTI, loans, and spending habits. Get a clearer picture of what you can afford — and what to adjust.
              </p>
            </motion.div>
          </div>

          {/* Feature 3 */}
          <div className="mb-28 grid items-center gap-16 md:grid-cols-2">
            <motion.div className="space-y-5"
              initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }} transition={{ duration: 0.8 }}>
              <div className="inline-flex rounded-2xl p-3 text-white" style={{ background: "var(--accent-blue)" }}>
                <TrendingUp className="h-6 w-6" />
              </div>
              <h3 className="text-3xl font-light" style={{ fontFamily: "'Cormorant Garamond', serif", color: "#1a2e3f" }}>
                Track Property Value
              </h3>
              <p className="italic text-sm" style={{ color: "#7a9ab8" }}>View Market Trends Over Time.</p>
              <p className="text-sm font-light leading-relaxed" style={{ color: "#5a7a96" }}>
                Enter any address to see property value changes over time. Instantly view price trends for the past 6 months to 10 years.
              </p>
            </motion.div>

            <motion.div initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }} transition={{ duration: 0.8 }}>
              <div className="rounded-3xl p-8 text-white shadow-xl" style={{ background: "#1a2e3f" }}>
                <div className="mb-4 flex items-center justify-between">
                  <span className="text-sm" style={{ color: "#7ec8e3" }}>Market Performance</span>
                  <span className="text-xs font-mono" style={{ color: "#7ec8e3" }}>LIVE DATA</span>
                </div>
                <div className="h-40 relative">
                  <svg className="w-full h-full" viewBox="0 0 100 50">
                    <motion.path 
                      initial={{ pathLength: 0 }}
                      whileInView={{ pathLength: 1 }}
                      transition={{ duration: 1.5, ease: "easeInOut" }}
                      d="M0,45 Q25,40 50,20 T100,5" 
                      fill="none" 
                      stroke="#10b981" 
                      strokeWidth="3" 
                      strokeLinecap="round"
                    />
                    <motion.path 
                      initial={{ opacity: 0 }}
                      whileInView={{ opacity: 0.15 }}
                      transition={{ delay: 1 }}
                      d="M0,45 Q25,40 50,20 T100,5 V50 H0 Z" 
                      fill="#10b981"
                    />
                  </svg>
                <div className="mb-6 text-3xl font-light" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
                  +12.4% <TrendingUp className="inline h-5 w-5 ml-1" style={{ color: "#7ec8e3" }} />
                </div>
                <AnimatedChart />
              </div>
            </motion.div>
          </div>

          {/* Feature 4 */}
          <div className="mb-28 grid items-center gap-16 md:grid-cols-2">
            <motion.div className="flex justify-center"
              initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }} transition={{ duration: 0.8 }}>
              <RoundUpCounter />
            </motion.div>
            <motion.div className="space-y-5"
              initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }} transition={{ duration: 0.8 }}>
              <div className="inline-flex rounded-2xl p-3 text-white" style={{ background: "#3a6490" }}>
                <PiggyBank className="h-6 w-6" />
              </div>
            }
          />

          {/* Feature 4: RoundUpBuddy */}
          <FeatureBlock 
            reverse
            icon={<PiggyBank className="w-8 h-8" />}
            iconBg="bg-orange-500"
            title="RoundUpBuddy"
            description={[
              { icon: <CheckCircle2 className="text-orange-400 w-5 h-5 shrink-0 mt-1" />, title: "Automated Micro-savings", text: "Round up every purchase to the nearest dollar and watch your wealth grow." }
            ]}
            visual={
              <div className="relative flex justify-center py-10">
                <motion.div 
                    animate={{ scale: [1, 1.2, 1], opacity: [0.1, 0.2, 0.1] }} 
                    transition={{ duration: 5, repeat: Infinity }}
                    className="absolute inset-0 bg-orange-800 rounded-full blur-[50px] scale-75"
                ></motion.div>
                <div className="relative bg-slate-900 shadow-2xl rounded-full w-56 h-56 flex flex-col items-center justify-center border-[12px] border-orange-950 shadow-[0_0_30px_rgba(249,115,22,0.3)]">
                  <p className="text-xs font-semibold text-slate-500 uppercase tracking-widest font-mono">STATUS: Saved</p>
                  <p className="text-4xl font-black text-orange-500">$1,240.85</p>
                </div>
              <h3 className="text-3xl font-light" style={{ fontFamily: "'Cormorant Garamond', serif", color: "#1a2e3f" }}>
                RoundUpBuddy
              </h3>
              <p className="font-medium text-sm" style={{ color: "var(--accent-blue)" }}>Save spare change, grow real wealth.</p>
              <ul className="space-y-3">
                {["Connect your bank securely", "Grocery trips, gas, dining — every cent counts", "Round up every purchase to the nearest dollar", "Earn without even thinking about it"].map((t) => (
                  <li key={t} className="flex items-start gap-3 text-sm font-light" style={{ color: "#5a7a96" }}>
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" style={{ color: "var(--accent-blue)" }} />
                    {t}
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>

          {/* Feature 5 */}
          <div className="grid items-center gap-16 md:grid-cols-2">
            <motion.div className="space-y-5"
              initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }} transition={{ duration: 0.8 }}>
              <div className="inline-flex rounded-2xl p-3 text-white" style={{ background: "#1a2e3f" }}>
                <Activity className="h-6 w-6" />
              </div>
            }
          />
              <h3 className="text-3xl font-light" style={{ fontFamily: "'Cormorant Garamond', serif", color: "#1a2e3f" }}>
                Track Your Loan
              </h3>
              <p className="text-sm italic" style={{ color: "#7a9ab8" }}>Own your progress with real-time data.</p>
              <div className="space-y-2 text-sm font-light" style={{ color: "#5a7a96" }}>
                <p>Securely link your mortgage or loan account to sync real-time data.</p>
                <p>View your current balance, interest rate, and monthly payments all in one place.</p>
              </div>
            </motion.div>
            <motion.div initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }} transition={{ duration: 0.8 }}>
              <LoanTrackerCard />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="relative z-10 py-32 px-4 text-center">
        <motion.div 
           initial="hidden"
           whileInView="visible"
           viewport={{ once: true }}
           variants={fadeIn}
           className="max-w-3xl mx-auto"
        >
          <h2 className="text-4xl font-bold mb-8 text-white tracking-tight">Ready to start your journey?</h2>
          <Link to="/dashboard">
            <Button size="lg" className="h-16 px-12 rounded-full text-lg shadow-[0_0_40px_rgba(59,130,246,0.7)] hover:shadow-[0_0_60px_rgba(59,130,246,1)] transition-all bg-blue-600 hover:bg-blue-500 text-white font-bold">
              Get Started Now
            </Button>
          </Link>
        </motion.div>

      {/* ── FINAL CTA ── */}
      <section
        className="relative overflow-hidden py-32 text-center"
        style={{
          background: "linear-gradient(160deg, #c8dff0 0%, #dce9f5 30%, #e8f4fb 55%, #c0d8ef 80%, #a8c8e4 100%)",
        }}
      >
        <svg className="absolute inset-0 w-full h-full pointer-events-none opacity-[0.10] mix-blend-overlay" style={{ zIndex: 10 }}>
          <filter id="grain2">
            <feTurbulence type="fractalNoise" baseFrequency="0.68" numOctaves="4" stitchTiles="stitch" />
            <feColorMatrix type="saturate" values="0" />
          </filter>
          <rect width="100%" height="100%" filter="url(#grain2)" />
        </svg>

        <div className="absolute inset-0 pointer-events-none" style={{ zIndex: 11, background: "radial-gradient(ellipse 110% 110% at 50% 50%, transparent 42%, rgba(26,46,63,0.14) 100%)" }} />

        <motion.div className="relative z-10 px-4"
          initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }} transition={{ duration: 0.9 }}>
          <p className="text-xs tracking-[0.3em] uppercase mb-6" style={{ color: "rgba(26,46,63,0.55)" }}>Begin Your Journey</p>
          <h2 className="mb-6" style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "clamp(2.5rem, 6vw, 5rem)", fontWeight: 300, lineHeight: 1.1, color: "#1a2e3f" }}>
            Ready to find<br /><em>your home?</em>
          </h2>
          <p className="mx-auto mb-10 max-w-lg font-light text-lg" style={{ color: "rgba(26,46,63,0.68)" }}>
            Start with a quick financial quiz and let dwllo guide you toward smarter property decisions.
          </p>
          <Link to="/fpq">
            <button
              className="rounded-full px-12 py-5 text-sm font-medium tracking-[0.15em] uppercase transition-all hover:brightness-110 hover:-translate-y-1"
              style={{ background: "#1a2e3f", color: "white", letterSpacing: "0.15em", boxShadow: "0 10px 30px rgba(26,46,63,0.25)" }}
            >
              Get Started Now
            </button>
          </Link>
        </motion.div>
      </section>

      {/* Footer */}
      <footer className="relative z-10 bg-[#070b19] border-t border-slate-800 pt-20 pb-10 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
            <div className="space-y-6">
              <h3 className="text-2xl font-bold text-white">
                Budget<span className="text-blue-500">Buddy</span>
              </h3>
              <div className="flex gap-4">
                <SocialIcon icon={<Facebook className="w-5 h-5" />} />
                <SocialIcon icon={<Twitter className="w-5 h-5" />} />
                <SocialIcon icon={<Instagram className="w-5 h-5" />} />
                <SocialIcon icon={<Linkedin className="w-5 h-5" />} />
              </div>
      {/* ── FOOTER ── */}
      <footer className="px-8 pt-16 pb-8" style={{ background: "#0f1e2b", color: "#7a9ab8" }}>
        <div className="mx-auto mb-12 grid max-w-7xl grid-cols-1 gap-12 md:grid-cols-4">
          <div className="space-y-5">
            <img src={dwlloLogo} alt="dwllo" className="h-7 select-none" style={{ filter: "brightness(0) invert(0.7)" }} />
            <p className="text-xs font-light leading-relaxed" style={{ color: "#3a5878" }}>
              Your thoughtful companion for smarter property decisions.
            </p>
            <div className="flex gap-4" style={{ color: "#3a5878" }}>
              <Facebook className="h-4 w-4 cursor-pointer transition-colors hover:text-slate-300" />
              <Twitter className="h-4 w-4 cursor-pointer transition-colors hover:text-slate-300" />
              <Instagram className="h-4 w-4 cursor-pointer transition-colors hover:text-slate-300" />
              <Linkedin className="h-4 w-4 cursor-pointer transition-colors hover:text-slate-300" />
            </div>
            <FooterColumn title="Company" links={["About Us", "Contact", "Blog", "FAQs"]} />
            <FooterColumn title="Help" links={["Help Center", "How it Works", "Security"]} />
            <FooterColumn title="Legal" links={["Privacy Policy", "Terms of Service", "Data"]} />
          </div>
          <div className="text-center text-slate-600 text-sm border-t border-slate-800 pt-8">
            © 2026 BudgetBuddy. All rights reserved.
          </div>

          {[
            { title: "Company", links: ["Contact Us", "About Us", "Blog", "FAQs"] },
            { title: "Help", links: ["Help Center", "How dwllo Works", "Security Practices", "Editorial Guidelines"] },
            { title: "Legal", links: ["Privacy Policy", "TX Privacy Policy", "Terms of Service", "Data Preferences"] },
          ].map(({ title, links }) => (
            <div key={title}>
              <h4 className="mb-5 text-xs font-medium uppercase tracking-widest" style={{ color: "#5a7a96" }}>{title}</h4>
              <ul className="space-y-3 text-xs font-light" style={{ color: "#3a5878" }}>
                {links.map((l) => (
                  <li key={l}><a href="#" className="transition-colors hover:text-slate-300">{l}</a></li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mx-auto max-w-7xl border-t pt-8 text-center text-xs" style={{ borderColor: "#1a3048", color: "#2a4060" }}>
          © 2026 dwllo. All rights reserved.
        </div>
      </footer>
    </div>
  );
}

