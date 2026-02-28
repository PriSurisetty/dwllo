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
  ShieldCheck,
  MapPin,
  CheckCircle2,
  Activity,
  Facebook,
  Twitter,
  Instagram,
  Linkedin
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

export function LandingPage() {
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
            <Link to="/dashboard">
              <Button size="lg" className="h-14 px-8 rounded-2xl shadow-[0_0_30px_rgba(59,130,246,0.5)] hover:shadow-[0_0_40px_rgba(59,130,246,0.7)] transition-all hover:-translate-y-1 bg-blue-600 hover:bg-blue-500 text-white font-bold">
                Start Your Profile
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
            </Link>
            <Link to="/login">
              <Button variant="ghost" size="lg" className="h-14 px-8 rounded-2xl text-slate-200 hover:bg-slate-800 flex gap-2 border border-slate-700">
                <LogIn className="w-5 h-5" />
                Log In
              </Button>
            </Link>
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
                  </div>
                  <div className="flex justify-between">
                    <div className="h-4 w-20 bg-emerald-950 rounded"></div>
                    <div className="h-4 w-20 bg-blue-950 rounded"></div>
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
                </div>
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
              </div>
            }
          />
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
            </div>
            <FooterColumn title="Company" links={["About Us", "Contact", "Blog", "FAQs"]} />
            <FooterColumn title="Help" links={["Help Center", "How it Works", "Security"]} />
            <FooterColumn title="Legal" links={["Privacy Policy", "Terms of Service", "Data"]} />
          </div>
          <div className="text-center text-slate-600 text-sm border-t border-slate-800 pt-8">
            © 2026 BudgetBuddy. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}
