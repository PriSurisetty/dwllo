import { Link } from "react-router-dom";
import { motion, useInView, useScroll, useTransform, AnimatePresence } from "framer-motion";
import { useRef, useState, useEffect } from "react";
import backgroundImg from "../../assets/background.png";
import houseImg from "../../assets/house.png";
import dwlloLogo from "../../assets/dwllo-logo.png";
import birdsVideo from "../../assets/birds.webm";
import {
  Calculator,
  Search,
  Home as HomeIcon,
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
  Lock,
  Heart,
} from "lucide-react";

/* ─── Fonts ─── */
const fontStyle = `
  @import url('https://fonts.googleapis.com/css2?family=Numans&family=Lexend+Deca:wght@100;200;300;400;500&family=Cormorant+Garamond:ital,wght@0,300;0,400;1,300;1,400&display=swap');
`;

/* ─── HeartClickAnimation ─── */
function HeartClickAnimation() {
  const [liked, setLiked] = useState(false);
  const [phase, setPhase] = useState<"idle" | "moving" | "clicking" | "done">("idle");

  useEffect(() => {
    if (phase !== "idle") return;
    const t1 = setTimeout(() => setPhase("moving"), 1200);
    const t2 = setTimeout(() => setPhase("clicking"), 2000);
    const t3 = setTimeout(() => { setLiked(true); setPhase("done"); }, 2300);
    const t4 = setTimeout(() => { setLiked(false); setPhase("idle"); }, 4800);
    return () => [t1, t2, t3, t4].forEach(clearTimeout);
  }, [phase]);

  return (
    <div className="absolute top-3 right-3">
      <motion.div
        className="flex h-8 w-8 items-center justify-center rounded-full shadow-md"
        animate={{ backgroundColor: "#ffffff", scale: phase === "clicking" ? 0.85 : liked ? [1, 1.3, 1] : 1 }}
        transition={{ duration: 0.25 }}
      >
        <motion.span className="text-sm" animate={{ scale: liked ? [1, 1.4, 1] : 1 }} transition={{ duration: 0.3 }}>
          {liked ? "♥️" : "🤍"}
        </motion.span>
      </motion.div>

      <motion.div
        className="pointer-events-none absolute"
        style={{ bottom: -28, right: -20 }}
        initial={{ opacity: 0, x: 18, y: 18 }}
        animate={
          phase === "moving" ? { opacity: 1, x: 0, y: 0 } :
          phase === "clicking" ? { opacity: 1, x: 0, y: 0, scale: 0.85 } :
          phase === "done" ? { opacity: 0 } :
          { opacity: 0, x: 18, y: 18 }
        }
        transition={{ duration: 0.35 }}
      >
        <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
          <path d="M4 2L4 16L7.5 12.5L10.5 19L12.5 18L9.5 11.5L14 11.5L4 2Z"
            fill="white" stroke="#1e293b" strokeWidth="1.2" strokeLinejoin="round" />
        </svg>
      </motion.div>

      {liked && (
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
          {[0, 60, 120, 180, 240, 300].map((angle) => (
            <motion.div key={angle} className="absolute h-1.5 w-1.5 rounded-full bg-red-400"
              initial={{ opacity: 1, x: 0, y: 0, scale: 1 }}
              animate={{ opacity: 0, x: Math.cos((angle * Math.PI) / 180) * 16, y: Math.sin((angle * Math.PI) / 180) * 16, scale: 0 }}
              transition={{ duration: 0.5 }} />
          ))}
        </div>
      )}
    </div>
  );
}

/* ─── Count hook ─── */
function useCountUpLoop(target: number, decimals = 0, duration = 2, delay = 0.3, pauseAt = 2, resetDuration = 0.8) {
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
            else { setValue(0); loopRef.current = setTimeout(runCycle, 600); }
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

/* ─── AnimatedBars ─── */
function AnimatedBars() {
  return (
    <div className="space-y-3">
      {[
        { label: "Savings", color: "#5a8fbb", width: "85%" },
        { label: "Income", color: "#7ec8e3", width: "70%" },
        { label: "Debt", color: "#3a6490", width: "40%" },
      ].map((bar) => (
        <div key={bar.label}>
          <div className="flex justify-between text-[10px] uppercase tracking-widest mb-1 opacity-70">
            <span>{bar.label}</span><span>{bar.width}</span>
          </div>
          <div className="h-1.5 w-full rounded-full bg-slate-700/30 overflow-hidden">
            <motion.div
              initial={{ width: 0 }} whileInView={{ width: bar.width }}
              transition={{ duration: 1, ease: "easeOut" }}
              className="h-full rounded-full" style={{ backgroundColor: bar.color }}
            />
          </div>
        </div>
      ))}
    </div>
  );
}

/* ─── AnimatedChart ─── */
function AnimatedChart() {
  return (
    <div className="h-32 w-full flex items-end gap-1 px-2">
      {[40, 70, 45, 90, 65, 80, 95, 70, 85].map((h, i) => (
        <motion.div key={i}
          initial={{ height: 0 }} whileInView={{ height: `${h}%` }}
          transition={{ duration: 0.8, delay: i * 0.05 }}
          className="flex-1 rounded-t-sm"
          style={{ background: "linear-gradient(to top, #3a6490, #7ec8e3)" }}
        />
      ))}
    </div>
  );
}

/* ─── RoundUpCounter ─── */
function RoundUpCounter() {
  return (
    <div className="relative h-64 w-64 rounded-full border border-slate-200 flex flex-col items-center justify-center bg-white shadow-inner">
      <div className="text-xs uppercase tracking-tighter text-slate-400 mb-1">Spare Change Saved</div>
      <div className="text-4xl font-light text-[#1a2e3f]">$1,248.52</div>
      <div className="mt-4 flex gap-1">
        {[1, 2, 3].map(i => (
          <div key={i} className="h-1 w-1 rounded-full bg-blue-400 animate-pulse" style={{ animationDelay: `${i * 0.2}s` }} />
        ))}
      </div>
    </div>
  );
}

/* ─── LoanTrackerCard ─── */
function LoanTrackerCard() {
  return (
    <div className="rounded-2xl p-6 bg-white shadow-xl border border-slate-100 max-w-sm">
      <div className="flex justify-between items-center mb-6">
        <div className="h-8 w-8 rounded-lg bg-slate-100 flex items-center justify-center text-slate-600">🏦</div>
        <span className="text-[10px] font-bold text-green-600 bg-green-50 px-2 py-1 rounded">SYNCED</span>
      </div>
      <div className="space-y-4">
        <div>
          <p className="text-xs text-slate-400 uppercase">Remaining Balance</p>
          <p className="text-2xl font-semibold text-slate-800">$342,000.00</p>
        </div>
        <div className="h-2 w-full bg-slate-100 rounded-full">
          <div className="h-full w-1/3 bg-blue-500 rounded-full" />
        </div>
        <p className="text-[10px] text-slate-400 text-center italic">120 of 360 payments made</p>
      </div>
    </div>
  );
}

/* ─── LockedTooltip ─── */
function LockedTooltip({ children }: { children: React.ReactNode }) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div
      className="relative flex items-center w-full"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {children}
      <AnimatePresence>
        {isHovered && (
          <motion.div
            initial={{ opacity: 0, x: 10 }}
            animate={{ opacity: 1, x: 20 }}
            exit={{ opacity: 0, x: 10 }}
            className="absolute left-full z-50 whitespace-nowrap rounded-md px-3 py-1.5 text-[10px] uppercase tracking-wider text-white shadow-xl pointer-events-none"
            style={{ background: "#1a2e3f" }}
          >
            Log in and complete quiz to unlock
            <div
              className="absolute top-1/2 -left-1 -translate-y-1/2 rotate-45 h-2 w-2"
              style={{ background: "#1a2e3f" }}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

/* ─── HamburgerNav ─── */
function HamburgerNav() {
  const [open, setOpen] = useState(false);

  const navLinks = [
    { label: "Properties",      to: "/dashboard",           locked: true },
    { label: "Risk Analysis",   to: "/risk-analysis",       locked: true },
    { label: "RoundUp Buddy",   to: "/roundup",             locked: true },
    { label: "Savings Tracker", to: "/savings",             locked: true },
    { label: "Property Value",  to: "/property-evaluation", locked: true },
    { label: "Log In",          to: "/login",               locked: false },
    { label: "Get Started",     to: "/fpq",                 locked: false },
  ];

  return (
    <>
      <nav
        className="fixed top-0 left-0 right-0 z-50 flex items-center px-6 py-4"
        style={{
          background: "rgba(255, 255, 255, 0)",
          backdropFilter: "blur(20px)",
          borderBottom: "1px solid rgba(255,255,255,0.25)",
        }}
      >
        <button
          onClick={() => setOpen((v) => !v)}
          className="flex flex-col justify-center gap-[5px] p-1 mr-5 focus:outline-none"
          aria-label="Toggle menu"
        >
          <motion.span className="block h-[2px] w-6 rounded-full" style={{ background: "#1a2e3f" }}
            animate={open ? { rotate: 45, y: 7 } : { rotate: 0, y: 0 }} transition={{ duration: 0.25 }} />
          <motion.span className="block h-[2px] w-6 rounded-full" style={{ background: "#1a2e3f" }}
            animate={open ? { opacity: 0 } : { opacity: 1 }} transition={{ duration: 0.2 }} />
          <motion.span className="block h-[2px] w-6 rounded-full" style={{ background: "#1a2e3f" }}
            animate={open ? { rotate: -45, y: -7 } : { rotate: 0, y: 0 }} transition={{ duration: 0.25 }} />
        </button>
      </nav>

      {/* Slide-in drawer */}
      <motion.div
        className="fixed top-0 left-0 z-40 h-full w-72 shadow-2xl flex flex-col pt-24 pb-10 px-8"
        style={{ background: "rgba(240,247,253,0.97)", backdropFilter: "blur(24px)" }}
        initial={{ x: "-100%" }}
        animate={{ x: open ? 0 : "-100%" }}
        transition={{ type: "spring", stiffness: 320, damping: 34 }}
      >
        <p className="text-xs tracking-[0.28em] uppercase mb-8" style={{ color: "#7a9ab8" }}>Menu</p>
        <ul className="space-y-1 flex-1">
          {navLinks.map(({ label, to, locked }, i) => (
            <motion.li key={label}
              initial={{ opacity: 0, x: -16 }}
              animate={open ? { opacity: 1, x: 0 } : { opacity: 0, x: -16 }}
              transition={{ delay: open ? 0.06 * i + 0.1 : 0, duration: 0.3 }}
            >
              {locked ? (
                <LockedTooltip>
                  <div
                    className="flex w-full items-center justify-between py-3 text-base font-light opacity-50 cursor-not-allowed"
                    style={{ color: "#1a2e3f", borderBottom: "1px solid rgba(90,143,187,0.10)" }}
                  >
                    <span>{label}</span>
                    <Lock className="h-3.5 w-3.5" style={{ color: "#7a9ab8" }} />
                  </div>
                </LockedTooltip>
              ) : (
                <Link
                  to={to}
                  onClick={() => setOpen(false)}
                  className="block py-3 text-base font-light transition-all hover:translate-x-1"
                  style={{ color: "#1a2e3f", borderBottom: "1px solid rgba(90,143,187,0.10)" }}
                >
                  {label}
                </Link>
              )}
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

/* ─── Birds video overlay ─── */
function Videobirds() {
  return (
    <video autoPlay loop muted playsInline
      className="absolute inset-0 w-full h-full object-cover pointer-events-none z-[6] mix-blend-multiply opacity-40">
      <source src={birdsVideo} type="video/webm" />
    </video>
  );
}

/* ════════════════════════════════════════════
   Main Component
════════════════════════════════════════════ */
export function NewUserLandingPage() {
  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ["start start", "end start"] });
  const heroY = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);

  const { ref: r1, value: v1 } = useCountUpLoop(12400, 0, 2, 0.2);
  const { ref: r2, value: v2 } = useCountUpLoop(98, 0, 1.8, 0.4);
  const { ref: r3, value: v3 } = useCountUpLoop(4200, 0, 2, 0.3);

  return (
    <div className="overflow-x-hidden" style={{ fontFamily: "'Lexend Deca', sans-serif", background: "#eef5fb" }}>
      <style>{fontStyle}</style>

      <HamburgerNav />

      {/* ── HERO ── */}
      <section ref={heroRef} className="relative min-h-screen flex items-center overflow-hidden">
        <motion.div
          className="absolute inset-x-[-3%] inset-y-0 z-0 bg-cover bg-center bg-no-repeat pointer-events-none"
          style={{ backgroundImage: `url(${backgroundImg})`, y: heroY }}
          animate={{ x: [0, -18, 0] }}
          transition={{ duration: 35, repeat: Infinity, ease: "linear" }}
        />

        <Videobirds />

        <motion.img src={houseImg} alt=""
          className="absolute right-[6%] bottom-[4%] w-[clamp(500px,55vw,900px)] z-[4] pointer-events-none select-none"
          animate={{ y: [0, -6, 0] }} transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
        />

        <div className="relative z-10 mx-auto max-w-7xl w-full px-6">
          <motion.div className="max-w-xl"
            initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1.1 }}>
            <img src={dwlloLogo} alt="dwllo" className="w-[300px] mb-8" />
            <h1 className="text-[#1a2e3f] text-5xl font-light mb-6"
              style={{ fontFamily: "'Cormorant Garamond', serif" }}>
              Begin Your Journey.
            </h1>
            <p className="text-[#3a6490] text-lg font-light mb-10 max-w-md leading-relaxed">
              Personalized home ownership metrics designed for the modern buyer. Analyze real estate with institutional-grade data.
            </p>
            <Link to="/login">
              <button className="bg-[#1a2e3f] text-white px-8 py-4 rounded-full text-sm tracking-widest uppercase hover:bg-[#3a6490] transition-all">
                Get Started
              </button>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* ── STATS ── */}
      <section className="py-24" style={{ background: "linear-gradient(180deg, #e8f2fb 0%, #ddeaf6 100%)" }}>
        <div className="mx-auto max-w-5xl px-4">
          <div className="grid grid-cols-1 gap-12 text-center md:grid-cols-3">
            {[
              { ref: r1, value: `${v1.toLocaleString()}+`, label: "Homes Analyzed",   sub: "Across Texas markets" },
              { ref: r2, value: `${v2}%`,                  label: "Match Accuracy",   sub: "Personalized to your finances" },
              { ref: r3, value: `${v3.toLocaleString()}+`, label: "Happy Homeowners", sub: "And counting" },
            ].map(({ ref, value, label, sub }) => (
              <div key={label} ref={ref} className="space-y-2">
                <div className="text-5xl font-light text-[#1a2e3f]"
                  style={{ fontFamily: "'Cormorant Garamond', serif" }}>{value}</div>
                <div className="text-sm font-medium uppercase tracking-widest text-[#3a6490]">{label}</div>
                <div className="text-xs text-[#7a9ab8]">{sub}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── HOW IT WORKS ── */}
      <section className="py-28 px-4" style={{ background: "#f0f7fd" }}>
        <div className="mx-auto max-w-6xl">
          <motion.div className="mb-16 text-center"
            initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }} transition={{ duration: 0.7 }}>
            <p className="text-xs tracking-[0.3em] uppercase mb-3" style={{ color: "#7a9ab8" }}>How It Works</p>
            <h2 className="text-4xl font-light" style={{ fontFamily: "'Cormorant Garamond', serif", color: "#1a2e3f" }}>
              Three steps to your dream home
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {[
              { icon: <Calculator className="h-6 w-6" />, num: "01", title: "Take a Quick Financial Quiz", desc: "A short quiz helps us understand exactly where you stand." },
              { icon: <HomeIcon className="h-6 w-6" />,   num: "02", title: "Discover Your Matches",       desc: "Browse properties curated specifically to your unique financial health." },
              { icon: <Search className="h-6 w-6" />,     num: "03", title: "Track Your Savings",          desc: "Watch your progress in real-time as you save toward your dream home." },
            ].map(({ icon, num, title, desc }, i) => (
              <motion.div key={num}
                initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "200px" }} transition={{ duration: 0.7, delay: i * 0.15 }}
                className="group relative rounded-3xl p-8 bg-white/80 backdrop-blur-sm border border-slate-100 shadow-sm">
                <div className="mb-6 flex items-start justify-between">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl text-white bg-blue-400">{icon}</div>
                  <span className="text-5xl font-light text-blue-100" style={{ fontFamily: "'Cormorant Garamond', serif" }}>{num}</span>
                </div>
                <h3 className="mb-3 text-lg font-medium text-[#1a2e3f]">{title}</h3>
                <p className="text-sm font-light text-[#5a7a96]">{desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FEATURES ── */}
      <section className="py-28 px-4" style={{ background: "#eef5fb" }}>
        <div className="mx-auto max-w-6xl">
          <motion.div className="mb-20 text-center"
            initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }} transition={{ duration: 0.7 }}>
            <p className="text-xs tracking-[0.3em] uppercase mb-3" style={{ color: "#7a9ab8" }}>Features</p>
            <h2 className="text-4xl font-light" style={{ fontFamily: "'Cormorant Garamond', serif", color: "#1a2e3f" }}>
              Everything you need to own smarter
            </h2>
          </motion.div>

          {/* Feature 1 — Property Matching */}
          <div className="mb-28 grid items-center gap-16 md:grid-cols-2">
            <motion.div initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "200px" }} transition={{ duration: 0.8 }}>
              <div className="relative rounded-3xl overflow-hidden shadow-xl" style={{ background: "#1a2e3f" }}>
                <div className="p-6">
                  <div className="mb-4 flex items-center gap-3">
                    <div className="h-10 w-10 rounded-xl bg-white/10 flex items-center justify-center">
                      <MapPin className="h-5 w-5 text-[#7ec8e3]" />
                    </div>
                    <div>
                      <p className="text-xs text-[#7a9ab8] uppercase tracking-wider">Best Match</p>
                      <p className="text-white text-sm font-light">4 properties found</p>
                    </div>
                  </div>
                  {[
                    { address: "1842 Maple Creek Dr", price: "$385,000", match: "98%" },
                    { address: "203 Lakeview Terrace",  price: "$412,000", match: "94%" },
                    { address: "7710 Horizon Blvd",     price: "$359,000", match: "91%" },
                  ].map((p, i) => (
                    <motion.div key={i}
                      initial={{ opacity: 0, x: -10 }} whileInView={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.1 }}
                      className="relative mb-3 rounded-2xl p-4 flex items-center justify-between"
                      style={{ background: "rgba(255,255,255,0.06)" }}>
                      <HeartClickAnimation />
                      <div>
                        <p className="text-white text-sm font-light">{p.address}</p>
                        <p className="text-[#7a9ab8] text-xs">{p.price}</p>
                      </div>
                      <span className="text-xs font-medium px-2 py-1 rounded-full" style={{ background: "rgba(94,200,227,0.15)", color: "#7ec8e3" }}>
                        {p.match}
                      </span>
                    </motion.div>
                  ))}
                </div>
              </div>
            </motion.div>

            <motion.div className="space-y-5"
              initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "200px" }} transition={{ duration: 0.8 }}>
              <div className="inline-flex rounded-2xl p-3 text-white" style={{ background: "#5a8fbb" }}>
                <HomeIcon className="h-6 w-6" />
              </div>
              <h3 className="text-3xl font-light" style={{ fontFamily: "'Cormorant Garamond', serif", color: "#1a2e3f" }}>
                Smarter Property Matching
              </h3>
              <p className="italic text-sm" style={{ color: "#7a9ab8" }}>Curated to your exact financial profile.</p>
              <p className="text-sm font-light leading-relaxed" style={{ color: "#5a7a96" }}>
                dwllo analyzes your income, debts, and savings to surface properties you can actually afford — not just ones in your price range.
              </p>
            </motion.div>
          </div>

          {/* Feature 2 — Financial Health */}
          <div className="mb-28 grid items-center gap-16 md:grid-cols-2">
            <motion.div className="space-y-5"
              initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }}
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

            <motion.div initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "200px" }} transition={{ duration: 0.8 }}>
              <div className="rounded-3xl p-8 shadow-xl" style={{ background: "#1a2e3f", color: "white" }}>
                <p className="text-[10px] uppercase tracking-widest mb-6" style={{ color: "#7a9ab8" }}>Your Financial Snapshot</p>
                <AnimatedBars />
              </div>
            </motion.div>
          </div>

          {/* Feature 3 — Property Value */}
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

          {/* Feature 4 — RoundUpBuddy */}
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
                {[
                  "Connect your bank securely",
                  "Grocery trips, gas, dining — every cent counts",
                  "Round up every purchase to the nearest dollar",
                  "Earn without even thinking about it",
                ].map((t) => (
                  <li key={t} className="flex items-start gap-3 text-sm font-light" style={{ color: "#5a7a96" }}>
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" style={{ color: "#5a8fbb" }} />
                    {t}
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>

          {/* Feature 5 — Loan Tracker */}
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
      <section className="relative overflow-hidden py-32 text-center"
        style={{ background: "linear-gradient(160deg, #c8dff0 0%, #dce9f5 30%, #e8f4fb 55%, #c0d8ef 80%, #a8c8e4 100%)" }}>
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
            <button className="rounded-full px-12 py-5 text-sm font-medium tracking-[0.15em] uppercase transition-all hover:brightness-110 hover:-translate-y-1"
              style={{ background: "#1a2e3f", color: "white", letterSpacing: "0.15em", boxShadow: "0 10px 30px rgba(26,46,63,0.25)" }}>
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
            { title: "Help",    links: ["Help Center", "How dwllo Works", "Security Practices", "Editorial Guidelines"] },
            { title: "Legal",   links: ["Privacy Policy", "TX Privacy Policy", "Terms of Service", "Data Preferences"] },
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
