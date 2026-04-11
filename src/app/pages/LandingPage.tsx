import { Link } from "react-router-dom";
import { motion, useInView, useScroll, useTransform } from "framer-motion";
import { useRef, useState, useEffect } from "react";
import backgroundImg from "../../assets/background.png";
import houseImg from "../../assets/house.png";
import dwlloLogo from "../../assets/dwllo-logo.png";
import birdsVideo from "../../assets/birds.webm";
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

/* ─── Fonts ─── */
const fontStyle = `
  @import url('https://fonts.googleapis.com/css2?family=Numans&family=Lexend+Deca:wght@100;200;300;400;500&family=Cormorant+Garamond:ital,wght@0,300;0,400;1,300;1,400&display=swap');
`;

/* ── Color palette derived from cloud image ──
   Sky top:     #c8dff0  (pale blue)
   Sky mid:     #dce9f5  (lighter blue-white)
   Cloud white: #f4f8fc
   Horizon:     #e8f0f8
   Accent blue: #5a8fbb  (deeper sky)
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
  const isInView = useInView(ref, { once: true, margin: "200px" });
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
  const isInView = useInView(ref, { once: true, margin: "200px" });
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
          cx="50" cy="50" r="46" fill="none" stroke="#5a8fbb"
          strokeWidth="4" strokeLinecap="round" strokeDasharray="289"
          animate={{ strokeDashoffset: 289 - (value / 1240.85) * 289 }}
          transition={{ duration: 0.05 }}
        />
      </svg>
      <div className="relative flex h-full w-full flex-col items-center justify-center rounded-full bg-white shadow-[0_20px_50px_rgba(90,143,187,0.18)]">
        <p className="mb-1 text-xs text-slate-400">Total Saved</p>
        <p className="text-3xl font-bold" style={{ color: "#5a8fbb" }}>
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
        </div>
      </div>
    </div>
  );
}

/* ─── AnimatedChart ─── */
function AnimatedChart() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "200px" });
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
  const isInView = useInView(ref, { once: true, margin: "200px" });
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

/* ─── HamburgerNav ─── */
function HamburgerNav({ dwlloLogo }: { dwlloLogo: string }) {
  const [open, setOpen] = useState(false);

  const navLinks = [
    { label: "Properties", to: "/dashboard" },
    { label: "Risk Analysis", to: "/risk-analysis" },
    { label: "RoundUp Buddy", to: "/roundup" },
    { label: "Savings Tracker", to: "/savings" },
    { label: "Property Value", to: "/property-evaluation" },
    { label: "Log In", to: "/login" },
    { label: "Get Started", to: "/fpq" },
  ];

  return (
    <>
      {/* Slim top bar — only hamburger + logo */}
      <nav
        className="fixed top-0 left-0 right-0 z-50 flex items-center px-6 py-4"
        style={{
          background: "rgba(37, 150, 190, 0)",       // dark translucent
          backdropFilter: "blur(20px)",
          borderBottom: "1px solid rgba(255,255,255,0.25)",
        }}
      >
        {/* Hamburger button */}
        <button
          onClick={() => setOpen((v) => !v)}
          className="flex flex-col justify-center gap-[5px] p-1 mr-5 focus:outline-none"
          aria-label="Toggle menu"
        >
          <motion.span
            className="block h-[2px] w-6 rounded-full"
            style={{ background: "#1a2e3f" }}
            animate={open ? { rotate: 45, y: 7 } : { rotate: 0, y: 0 }}
            transition={{ duration: 0.25 }}
          />
          <motion.span
            className="block h-[2px] w-6 rounded-full"
            style={{ background: "#1a2e3f" }}
            animate={open ? { opacity: 0 } : { opacity: 1 }}
            transition={{ duration: 0.2 }}
          />
          <motion.span
            className="block h-[2px] w-6 rounded-full"
            style={{ background: "#1a2e3f" }}
            animate={open ? { rotate: -45, y: -7 } : { rotate: 0, y: 0 }}
            transition={{ duration: 0.25 }}
          />
        </button>

        {/* Logo */}
        {/* <Link to="/">
          <img
            src={dwlloLogo}
            alt="dwllo"
            className="h-7 select-none"
            style={{ filter: "drop-shadow(0 1px 8px rgba(26,46,63,0.20))" }}
          />
        </Link> */}
      </nav>

      {/* Slide-out drawer */}
      <motion.div
        className="fixed top-0 left-0 z-40 h-full w-72 shadow-2xl flex flex-col pt-24 pb-10 px-8"
        style={{ background: "rgba(240,247,253,0.97)", backdropFilter: "blur(24px)" }}
        initial={{ x: "-100%" }}
        animate={{ x: open ? 0 : "-100%" }}
        transition={{ type: "spring", stiffness: 320, damping: 34 }}
      >
        <p className="text-xs tracking-[0.28em] uppercase mb-8" style={{ color: "#7a9ab8" }}>Menu</p>
        <ul className="space-y-1 flex-1">
          {navLinks.map(({ label, to }, i) => (
            <motion.li key={label}
              initial={{ opacity: 0, x: -16 }}
              animate={open ? { opacity: 1, x: 0 } : { opacity: 0, x: -16 }}
              transition={{ delay: open ? 0.06 * i + 0.1 : 0, duration: 0.3 }}
            >
              <Link
                to={to}
                onClick={() => setOpen(false)}
                className="block py-3 text-base font-light transition-all hover:translate-x-1"
                style={{
                  color: "#1a2e3f",
                  borderBottom: "1px solid rgba(90,143,187,0.10)",
                }}
              >
                {label}
              </Link>
            </motion.li>
          ))}
        </ul>
        <p className="text-xs font-light" style={{ color: "#7a9ab8" }}>© 2026 dwllo</p>
      </motion.div>

      {/* Backdrop */}
      {open && (
        <motion.div
          className="fixed inset-0 z-30"
          style={{ background: "rgba(26,46,63,0.25)" }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setOpen(false)}
        />
      )}
    </>
  );
}


/* ─── VideoBirds: webm bird animation — multiply blend removes green BG ─── */
function Videobirds() {
  return (
    <video
      autoPlay
      loop
      muted
      playsInline
      style={{
        position: "absolute",
        top: 0,
        left: 0,
        width: "100%",
        height: "100%",
        objectFit: "cover",
        pointerEvents: "none",
        zIndex: 6,
        mixBlendMode: "multiply",
      }}
    >
      <source src={birdsVideo} type="video/webm" />
    </video>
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
    <div className="overflow-x-hidden" style={{ fontFamily: "'Lexend Deca', sans-serif", background: "#eef5fb" }}>
      <style>{fontStyle}</style>

      {/* ── NAV ── */}
      <HamburgerNav dwlloLogo={dwlloLogo} />

      {/* ── HERO ── */}
      <section
        ref={heroRef}
        className="relative min-h-screen flex items-center overflow-hidden"
      >
        {/* ── Layer 0: Static sky/cloud background (no house) ── */}
        <motion.div
          className="absolute pointer-events-none"
          style={{
            top: 0,
            bottom: 0,
            left: "-3%",
            right: "-3%",
            backgroundImage: `url(${backgroundImg})`,
            backgroundSize: "cover",
            backgroundPosition: "center top",
            backgroundRepeat: "no-repeat",
            zIndex: 0,
          }}
          animate={{ x: [0, -18, 0] }}
          transition={{ duration: 35, repeat: Infinity, ease: "linear" }}
        />

        {/* ── Bird animation overlay ── */}
        <Videobirds />

        {/* ── Soft light shimmer overlay ── */}
        <motion.div
          className="absolute inset-0 pointer-events-none"
          style={{
            zIndex: 1,
            background: "radial-gradient(ellipse 80% 60% at 60% 30%, rgba(255,255,255,0.06) 0%, transparent 70%)",
          }}
          animate={{ opacity: [0.03, 0.08, 0.03] }}
          transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
        />

        {/* ── Layer 4: House PNG (fixed, slight float) ── */}
        <motion.img
          src={houseImg}
          alt=""
          className="absolute pointer-events-none select-none"
          style={{
            right: "6%",
            bottom: "4%",
            width: "clamp(500px, 55vw, 900px)",
            zIndex: 4,
            mixBlendMode: "normal",
          }}
          animate={{ y: [0, -6, 0] }}
          transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
        />

        {/* ── Local mist strip — blends house base into clouds ── */}
        <div
          className="absolute pointer-events-none"
          style={{
            right: "12%",
            bottom: "23%",
            width: "clamp(350px, 38vw, 750px)",
            height: "320px",
            zIndex: 5,
            filter: "blur(35px)",
            opacity: 1.0,
            background: "radial-gradient(ellipse 90% 60% at 50% 100%, rgba(255,255,255,1) 0%, rgba(240,248,255,0.85) 30%, rgba(225,240,252,0.5) 55%, transparent 78%)",
          }}
        />

        {/* ── Layer 3: Front fog — mist band that makes house look like it's emerging from clouds ── */}

        {/* Fog base — wide flat band across the bottom half */}
        <motion.div
          className="absolute pointer-events-none"
          style={{
            bottom: "-5%",
            left: "-5%",
            width: "110%",
            height: "55%",
            zIndex: 3,
            filter: "blur(32px)",
            opacity: 0.55,
            background: "linear-gradient(to top, rgba(235,245,255,0.95) 0%, rgba(225,240,253,0.6) 30%, rgba(215,235,252,0.2) 65%, transparent 100%)",
          }}
          animate={{ y: [0, -20, 0] }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
        />

        {/* Fog billow left — organic puff on the left side */}
        <motion.div
          className="absolute pointer-events-none"
          style={{
            bottom: "0%",
            left: "-8%",
            width: "55%",
            height: "40%",
            zIndex: 3,
            filter: "blur(40px)",
            opacity: 0.45,
            background: "radial-gradient(ellipse 80% 70% at 30% 90%, rgba(240,248,255,1) 0%, rgba(220,238,252,0.55) 45%, transparent 75%)",
            borderRadius: "60% 40% 30% 70% / 40% 60% 40% 60%",
          }}
          animate={{ x: [0, 12, 0], y: [0, -5, 0] }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut", delay: 2 }}
        />

        {/* Fog billow right — puff rising up under the house */}
        <motion.div
          className="absolute pointer-events-none"
          style={{
            bottom: "2%",
            right: "-2%",
            width: "50%",
            height: "38%",
            zIndex: 3,
            filter: "blur(36px)",
            opacity: 0.50,
            background: "radial-gradient(ellipse 75% 65% at 65% 85%, rgba(240,248,255,1) 0%, rgba(218,236,252,0.5) 45%, transparent 78%)",
            borderRadius: "40% 60% 60% 40% / 60% 40% 60% 40%",
          }}
          animate={{ x: [0, -10, 0], y: [0, -7, 0] }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut", delay: 5 }}
        />

        {/* Parallax overlay */}
        <motion.div
          className="absolute inset-0 pointer-events-none"
          style={{
            y: bgY,
            background: "radial-gradient(ellipse 120% 55% at 50% 0%, rgba(200,223,240,0.08) 0%, transparent 70%)",
            zIndex: 1,
          }}
        />

        {/* Left-side scrim so text pops without darkening the house/clouds */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background: "linear-gradient(to right, rgba(26,46,63,0.38) 0%, rgba(26,46,63,0.18) 40%, transparent 65%)",
            zIndex: 5,
          }}
        />

        {/* Bottom vignette */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background: "linear-gradient(to bottom, transparent 40%, rgba(26,46,63,0.10) 100%)",
            zIndex: 5,
          }}
        />

        {/* Film grain — Layer 5 */}
        <svg className="absolute inset-0 w-full h-full pointer-events-none opacity-[0.06] mix-blend-overlay" style={{ zIndex: 10 }}>
          <filter id="grain">
            <feTurbulence type="fractalNoise" baseFrequency="0.68" numOctaves="4" stitchTiles="stitch" />
            <feColorMatrix type="saturate" values="0" />
          </filter>
          <rect width="100%" height="100%" filter="url(#grain)" />
        </svg>

        <div className="relative z-10 mx-auto max-w-7xl w-full px-2" style={{ paddingTop: "12vh", paddingBottom: "8vh" }}>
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
              className="mb-0 select-none pointer-events-none"
              style={{
                width: "clamp(700px, 80vw, 900px)",
                filter: "drop-shadow(0 4px 32px rgba(26,46,63,0.22))",
                position: "relative",   // add this
                left: "-150px",           // move right/left — use negative like "-20px" to go left
                top: "-100px",
                marginBottom: "-190px", 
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
          className="absolute bottom-20 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
          style={{ zIndex: 20 }}
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <div className="h-10 w-[2px]" style={{ background: "rgba(255,255,255,0.85)" }} />
          <span style={{ fontSize: "0.85rem", letterSpacing: "0.25em", color: "rgba(255,255,255,0.95)", fontWeight: 600, textShadow: "0 0 12px rgba(255,255,255,0.9)" }} className="uppercase">Scroll</span>
        </motion.div>
      </section>

      {/* ── STATS ── */}
      <StatsSection />

      {/* ── HOW IT WORKS ── */}
      <section className="py-28 px-4" style={{ background: "#f0f7fd" }}>
        <div className="mx-auto max-w-6xl">
          <motion.div className="mb-20 text-center"
            initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "200px" }} transition={{ duration: 0.8 }}>
            <p className="text-xs tracking-[0.3em] uppercase mb-4" style={{ color: "#7a9ab8" }}>The Process</p>
            <h2 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "clamp(3rem, 8vw, 6rem)", fontWeight: 300, lineHeight: 1.1, color: "#1a2e3f" }}>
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
                viewport={{ once: true, margin: "200px" }} transition={{ duration: 0.7, delay: i * 0.15 }}
                className="group relative rounded-3xl p-8 transition-all hover:-translate-y-1"
                style={{ background: "rgba(255,255,255,0.85)", border: "1px solid rgba(90,143,187,0.12)", backdropFilter: "blur(10px)", boxShadow: "0 4px 24px rgba(90,143,187,0.08)" }}
              >
                <div className="mb-6 flex items-start justify-between">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl text-white" style={{ background: "#5a8fbb" }}>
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

      {/* ── WHAT WE OFFER ── */}
      <section className="py-24 px-4" style={{ background: "linear-gradient(180deg, #ddeaf6 0%, #f0f7fd 100%)" }}>
        <div className="mx-auto max-w-6xl">
          <motion.div className="mb-20 text-center"
            initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "200px" }}>
            <p className="text-xs tracking-[0.3em] uppercase mb-4" style={{ color: "#7a9ab8" }}>Features</p>
            <h2 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "clamp(2.5rem, 5vw, 4rem)", fontWeight: 300, color: "#1a2e3f" }}>
              What We Offer
            </h2>
            <div className="mx-auto mt-4 h-px w-16" style={{ background: "#5a8fbb" }} />
          </motion.div>

          {/* Feature 1 */}
          <div className="mb-28 grid items-center gap-16 md:grid-cols-2">
            <motion.div className="space-y-6"
              initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "200px" }} transition={{ duration: 0.8 }}>
              <div className="inline-flex rounded-2xl p-3 text-white" style={{ background: "#5a8fbb" }}>
                <Search className="h-6 w-6" />
              </div>
              <h3 className="text-3xl font-light" style={{ fontFamily: "'Cormorant Garamond', serif", color: "#1a2e3f" }}>
                Find Your Perfect Home Match
              </h3>
              <div className="space-y-5">
                {[
                  { icon: <MapPin className="h-4 w-4 mt-0.5 shrink-0" style={{ color: "#5a8fbb" }} />, title: "Set Your Budget & Preferences", desc: "Customize with price range, credit score, and more. Only see properties that match your financial profile." },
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
              viewport={{ once: true, margin: "200px" }} transition={{ duration: 0.8 }}>
              {/* Outer wrapper with padding to make room for floating card */}
              <div className="relative pb-6 pr-6">

                {/* Main listing card — no overflow-hidden on outer so floating card isn't clipped */}
                <div className="rounded-3xl shadow-2xl" style={{ background: "white", border: "1px solid rgba(90,143,187,0.12)" }}>

                  {/* Photo — overflow-hidden only on this inner div */}
                  <div className="rounded-t-3xl overflow-hidden relative">
                    <img src="https://royaltexan.com/wp-content/uploads/2025/03/001-15563-Republic-Ranch-Rd.webp" alt="Property" className="w-full h-52 object-cover" />
                    <HeartClickAnimation />
                    <div className="absolute bottom-3 left-3 flex items-center gap-1.5 rounded-full px-3 py-1 shadow-sm backdrop-blur-sm"
                      style={{ background: "rgba(255,255,255,0.92)" }}>
                      <span className="text-xs">⚠️</span>
                      <span className="text-xs font-medium text-amber-700">Moderate Risk</span>
                    </div>
                    <div className="absolute top-3 left-3 rounded-full px-2.5 py-0.5 text-xs font-medium"
                      style={{ background: "rgba(90,143,187,0.9)", color: "white" }}>
                      Active
                    </div>
                  </div>

                  {/* Card body */}
                  <div className="px-5 pt-4 pb-5">
                    <div className="flex items-start justify-between mb-1">
                      <div>
                        <p className="font-medium text-sm leading-tight" style={{ color: "#1a2e3f" }}>12847 Westover Hills Blvd</p>
                        <p className="text-xs" style={{ color: "#7a9ab8" }}>Austin, TX 78704</p>
                      </div>
                      <p className="text-xl font-light shrink-0 ml-3" style={{ fontFamily: "'Lexend Deca', serif", color: "#0f172a" }}>$1,793,000</p>
                    </div>

                    <div className="flex gap-4 text-xs py-3 border-y my-3" style={{ color: "#7a9ab8", borderColor: "rgba(90,143,187,0.1)" }}>
                      <span>3 bd</span>
                      <span style={{ color: "rgba(90,143,187,0.3)" }}>|</span>
                      <span>3 ba</span>
                      <span style={{ color: "rgba(90,143,187,0.3)" }}>|</span>
                      <span>1,781 sqft</span>
                    </div>

                    <div className="grid grid-cols-2 gap-3 mb-4">
                      <div className="rounded-2xl p-3" style={{ background: "#f0f7fd" }}>
                        <p className="text-xs uppercase tracking-wide mb-1" style={{ color: "#7a9ab8" }}>Savings Goal</p>
                        <p className="text-lg font-light" style={{ fontFamily: "'Cormorant Garamond', serif", color: "#1a2e3f" }}>$50,000</p>
                      </div>
                      <div className="rounded-2xl p-3" style={{ background: "#f0f7fd" }}>
                        <p className="text-xs uppercase tracking-wide mb-1" style={{ color: "#7a9ab8" }}>Property Fit</p>
                        <p className="text-lg font-light" style={{ fontFamily: "'Cormorant Garamond', serif", color: "#5a8fbb" }}>89/100</p>
                      </div>
                    </div>

                    <div className="flex gap-3">
                      {["🏡", "🗺️", "📤"].map((icon, i) => (
                        <button key={i} className="flex h-9 w-9 items-center justify-center rounded-full transition-all hover:scale-110"
                          style={{ background: "#f0f7fd", border: "1px solid rgba(90,143,187,0.15)" }}>
                          <span className="text-sm">{icon}</span>
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Floating Risk Analysis card */}
                <motion.div
                  className="absolute rounded-2xl p-4 shadow-xl"
                  style={{
                    bottom: "0px",
                    right: "0px",
                    width: "200px",
                    background: "white",
                    border: "1px solid rgba(90,143,187,0.15)",
                    zIndex: 10,
                  }}
                  initial={{ opacity: 0, y: 12, scale: 0.95 }}
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  viewport={{ once: true, margin: "200px" }}
                  transition={{ duration: 0.6, delay: 0.4 }}
                >
                  <div className="flex items-center gap-2 mb-3">
                    <span className="text-base">⚠️</span>
                    <p className="text-xs font-medium" style={{ color: "#1a2e3f" }}>Risk Analysis</p>
                  </div>
                  <p className="text-xs mb-2" style={{ color: "#7a9ab8" }}>
                    Risk Score = <span className="font-semibold" style={{ color: "#3a6490" }}>6.2 / 10</span>
                  </p>
                  <div className="h-2 rounded-full overflow-hidden mb-2" style={{ background: "#e0eef8" }}>
                    <motion.div
                      className="h-full rounded-full"
                      style={{ background: "linear-gradient(to right, #5a8fbb, #3a6490)" }}
                      initial={{ width: "0%" }}
                      whileInView={{ width: "62%" }}
                      viewport={{ once: true, margin: "200px" }}
                      transition={{ duration: 1.2, delay: 0.7, ease: "easeOut" }}
                    />
                  </div>
                  <p className="text-xs font-medium text-amber-600">Moderate Risk</p>
                </motion.div>

              </div>
            </motion.div>
          </div>

          {/* Feature 2 */}
          <div className="mb-28 grid items-center gap-16 md:grid-cols-2">
            <motion.div className="order-2 md:order-1"
              initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "200px" }} transition={{ duration: 0.8 }}>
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
              viewport={{ once: true, margin: "200px" }} transition={{ duration: 0.8 }}>
              <div className="inline-flex rounded-2xl p-3 text-white" style={{ background: "#3a6490" }}>
                <ShieldCheck className="h-6 w-6" />
              </div>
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
              viewport={{ once: true, margin: "200px" }} transition={{ duration: 0.8 }}>
              <div className="inline-flex rounded-2xl p-3 text-white" style={{ background: "#5a8fbb" }}>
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
              viewport={{ once: true, margin: "200px" }} transition={{ duration: 0.8 }}>
              <div className="rounded-3xl p-8 text-white shadow-xl" style={{ background: "#1a2e3f" }}>
                <div className="mb-4 flex items-center justify-between">
                  <span className="text-sm" style={{ color: "#7ec8e3" }}>Market Performance</span>
                  <span className="text-xs font-mono" style={{ color: "#7ec8e3" }}>LIVE DATA</span>
                </div>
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
              viewport={{ once: true, margin: "200px" }} transition={{ duration: 0.8 }}>
              <RoundUpCounter />
            </motion.div>
            <motion.div className="space-y-5"
              initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "200px" }} transition={{ duration: 0.8 }}>
              <div className="inline-flex rounded-2xl p-3 text-white" style={{ background: "#3a6490" }}>
                <PiggyBank className="h-6 w-6" />
              </div>
              <h3 className="text-3xl font-light" style={{ fontFamily: "'Cormorant Garamond', serif", color: "#1a2e3f" }}>
                RoundUpBuddy
              </h3>
              <p className="font-medium text-sm" style={{ color: "#5a8fbb" }}>Save spare change, grow real wealth.</p>
              <ul className="space-y-3">
                {["Connect your bank securely", "Grocery trips, gas, dining — every cent counts", "Round up every purchase to the nearest dollar", "Earn without even thinking about it"].map((t) => (
                  <li key={t} className="flex items-start gap-3 text-sm font-light" style={{ color: "#5a7a96" }}>
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" style={{ color: "#5a8fbb" }} />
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
              viewport={{ once: true, margin: "200px" }} transition={{ duration: 0.8 }}>
              <div className="inline-flex rounded-2xl p-3 text-white" style={{ background: "#1a2e3f" }}>
                <Activity className="h-6 w-6" />
              </div>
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
              viewport={{ once: true, margin: "200px" }} transition={{ duration: 0.8 }}>
              <LoanTrackerCard />
            </motion.div>
          </div>
        </div>
      </section>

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
          viewport={{ once: true, margin: "200px" }} transition={{ duration: 0.9 }}>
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