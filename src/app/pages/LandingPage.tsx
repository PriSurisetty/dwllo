import { Link } from "react-router-dom";
import { Button } from "../components/ui/button";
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

export function LandingPage() {
  return (
    <div className="bg-white">
      {/* Hero Section */}
      <section className="py-20 px-4 text-center bg-gradient-to-b from-blue-50 to-white">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-6xl font-extrabold text-gray-900 mb-6 tracking-tight">
            Budget<span className="text-blue-600">Buddy</span>
          </h1>
          <p className="text-2xl text-gray-600 mb-10 max-w-2xl mx-auto">
            Your Ultimate Property Investment Companion. 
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
                <Button variant="outline" size="lg" className="text-lg px-8 py-7 rounded-xl flex gap-2">
                    <LogIn className="w-5 h-5" />
                        Log In
                </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* How It Works Steps */}
      <section className="max-w-7xl mx-auto py-24 px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-gray-900">Buy Smarter. Stress Less.</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center">
          <div className="flex flex-col items-center">
            <div className="w-16 h-16 bg-blue-100 text-blue-600 rounded-2xl flex items-center justify-center mb-6">
              <Calculator className="w-8 h-8" />
            </div>
            <h3 className="text-xl font-semibold mb-3">1. Take a Quick Financial Quiz.</h3>
            <p className="text-gray-600">Complete a short quiz about your income, debts, and savings goals.</p>
          </div>

          <div className="flex flex-col items-center">
            <div className="w-16 h-16 bg-green-100 text-green-600 rounded-2xl flex items-center justify-center mb-6">
              <HomeIcon className="w-8 h-8" />
            </div>
            <h3 className="text-xl font-semibold mb-3">2. Discover Matches.</h3>
            <p className="text-gray-600">Browse a curated list of properties that specifically fit your unique financial health.</p>
          </div>

          <div className="flex flex-col items-center">
            <div className="w-16 h-16 bg-purple-100 text-purple-600 rounded-2xl flex items-center justify-center mb-6">
              <Search className="w-8 h-8" />
            </div>
            <h3 className="text-xl font-semibold mb-3">3. Track Your Savings</h3>
            <p className="text-gray-600">Watch your progress in real-time as you save for your dream down payment.</p>
          </div>
        </div>
      </section>

      {/* WHAT WE OFFER - VERTICAL STACKED SECTIONS */}
      <section className="bg-slate-50 border-t border-gray-100">
        <div className="max-w-7xl mx-auto py-20 px-4">
          <div className="text-center mb-20">
            <h2 className="text-5xl font-bold text-gray-900 mb-4">What We Offer</h2>
            <div className="w-24 h-1 bg-blue-600 mx-auto rounded-full"></div>
          </div>

          {/* 1. Perfect Home Match */}
          <div className="flex flex-col md:flex-row items-center gap-16 mb-32">
            <div className="flex-1 space-y-6">
              <div className="inline-block p-3 bg-blue-600 text-white rounded-2xl shadow-lg">
                <Search className="w-8 h-8" />
              </div>
              <h3 className="text-4xl font-bold text-gray-900">Find Your Perfect Home Match</h3>
              <div className="space-y-4">
                <div className="flex gap-4">
                    <MapPin className="text-blue-500 w-6 h-6 shrink-0" />
                    <div>
                        <p className="font-bold text-lg">Set Your Budget and Preferences</p>
                        <p className="text-gray-600">Customize your search with price range, credit score, and more. Only see properties that match your financial profile.</p>
                    </div>
                </div>
                <div className="flex gap-4">
                    <ShieldCheck className="text-amber-500 w-6 h-6 shrink-0" />
                    <div>
                        <p className="font-bold text-lg">Smart Match with Risk Insights</p>
                        <p className="text-gray-600">Each listing includes a built-in risk score. Easily compare properties with real-time analysis.</p>
                    </div>
                </div>
              </div>
            </div>
            <div className="flex-1 w-full bg-white p-8 rounded-3xl shadow-xl border border-gray-100">
               <div className="bg-gray-50 rounded-xl p-6 space-y-4">
                  <div className="h-4 w-3/4 bg-gray-200 rounded animate-pulse"></div>
                  <div className="h-40 bg-blue-100 rounded-xl flex items-center justify-center">
                    <HomeIcon className="w-12 h-12 text-blue-400" />
                  </div>
                  <div className="flex justify-between">
                    <div className="h-4 w-1/4 bg-green-100 rounded"></div>
                    <div className="h-4 w-1/4 bg-blue-100 rounded"></div>
                  </div>
               </div>
            </div>
          </div>

          {/* 2. BudsHub */}
          <div className="flex flex-col md:flex-row-reverse items-center gap-16 mb-32">
            <div className="flex-1 space-y-6">
              <div className="inline-block p-3 bg-indigo-600 text-white rounded-2xl shadow-lg">
                <Calculator className="w-8 h-8" />
              </div>
              <h3 className="text-4xl font-bold text-gray-900">Plan Smarter with BudsHub</h3>
              <div className="space-y-4">
                <p className="text-xl text-gray-800 font-bold">💡 Visualize Your Savings Goals</p>
                <p className="text-gray-600">Use our savings calculator to estimate how much you need. Set a goal, pick a timeframe, and track your monthly targets.</p>
                <p className="text-xl text-gray-800 font-bold pt-4">📉 Master Your Financial Health</p>
                <p className="text-gray-600">Analyze your DTI, loans, and spending habits. Get a clearer picture of what you can afford—and what to adjust.</p>
              </div>
            </div>
            <div className="flex-1 w-full bg-white p-8 rounded-3xl shadow-xl border border-gray-100">
               <div className="space-y-6">
                 <div className="flex justify-between items-end h-32 gap-2">
                    <div className="bg-indigo-100 w-full h-1/2 rounded-t-lg"></div>
                    <div className="bg-indigo-200 w-full h-3/4 rounded-t-lg"></div>
                    <div className="bg-indigo-400 w-full h-[90%] rounded-t-lg"></div>
                    <div className="bg-indigo-600 w-full h-full rounded-t-lg"></div>
                 </div>
                 <div className="p-4 bg-indigo-50 rounded-xl text-center font-bold text-indigo-700">
                    Goal Progress: $50,000 Down Payment
                 </div>
               </div>
            </div>
          </div>

          {/* 3. Property Valuation Growth */}
          <div className="flex flex-col md:flex-row items-center gap-16 mb-32">
            <div className="flex-1 space-y-6">
              <div className="inline-block p-3 bg-emerald-600 text-white rounded-2xl shadow-lg">
                <TrendingUp className="w-8 h-8" />
              </div>
              <h3 className="text-4xl font-bold text-gray-900">Track Property Value</h3>
              <p className="text-xl text-gray-600 italic">View Market Trends Over Time.</p>
              <p className="text-gray-600 leading-relaxed">
                Enter any address to see property value changes over time. 
                Instantly view price trends for the past 6 months to 10 years.
              </p>
            </div>
            <div className="flex-1 w-full bg-emerald-900 p-8 rounded-3xl shadow-2xl text-white">
                <div className="mb-4 flex justify-between">
                    <span className="text-emerald-300">Market Performance</span>
                    <span className="text-emerald-400 text-xs font-mono">LIVE DATA</span>
                </div>
                <div className="text-3xl font-bold mb-6">+12.4% <TrendingUp className="inline w-6 h-6 ml-2 text-emerald-400" /></div>
                <div className="h-32 border-l border-b border-emerald-700 relative">
                    <svg className="w-full h-full" viewBox="0 0 100 50">
                        <path d="M0,45 Q25,40 50,20 T100,5" fill="none" stroke="#10b981" strokeWidth="3" />
                    </svg>
                </div>
            </div>
          </div>

          {/* 4. RoundUpBuddy */}
          <div className="flex flex-col md:flex-row-reverse items-center gap-16 mb-32">
            <div className="flex-1 space-y-6">
              <div className="inline-block p-3 bg-orange-500 text-white rounded-2xl shadow-lg">
                <PiggyBank className="w-8 h-8" />
              </div>
              <h3 className="text-4xl font-bold text-gray-900">RoundUpBuddy</h3>
              <p className="text-xl font-medium text-orange-600">Save spare change, grow real wealth.</p>
              <ul className="space-y-4">
                {[
                  'Connect your bank securely', 
                  'Grocery trips, gas, dining—every cent counts', 
                  'Round up every purchase to the nearest dollar', 
                  'Earn without even thinking about it'
                ].map((text, i) => (
                  <li key={i} className="flex gap-3 text-gray-700">
                    <CheckCircle2 className="text-orange-500 w-5 h-5 shrink-0" />
                    {text}
                  </li>
                ))}
              </ul>
            </div>
            <div className="flex-1 w-full flex justify-center">
                <div className="relative w-64 h-64">
                    <div className="absolute inset-0 bg-orange-100 rounded-full animate-ping opacity-20"></div>
                    <div className="relative bg-white shadow-2xl rounded-full w-full h-full flex flex-col items-center justify-center border-8 border-orange-50">
                        <p className="text-sm text-gray-400">Total Saved</p>
                        <p className="text-4xl font-bold text-orange-600">$1,240.85</p>
                    </div>
                </div>
            </div>
          </div>

          {/* 5. Loan Tracker */}
          <div className="flex flex-col md:flex-row items-center gap-16">
            <div className="flex-1 space-y-6">
              <div className="inline-block p-3 bg-purple-600 text-white rounded-2xl shadow-lg">
                <Activity className="w-8 h-8" />
              </div>
              <h3 className="text-4xl font-bold text-gray-900">Track Your Loan</h3>
              <p className="text-xl text-gray-600">Own your progress with real-time data.</p>
              <div className="space-y-4 text-gray-600">
                <p>Securely link your mortgage or loan account to sync real-time data.</p>
                <p>View your current balance, interest rate, and monthly payments all in one place.</p>
              </div>
            </div>
            <div className="flex-1 w-full bg-slate-900 text-white p-10 rounded-[3rem] shadow-2xl">
                <div className="space-y-8">
                    <div>
                        <p className="text-slate-400 text-sm">Remaining Balance</p>
                        <p className="text-4xl font-mono font-bold">$342,000.00</p>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                        <div className="p-4 bg-slate-800 rounded-2xl">
                            <p className="text-xs text-slate-400">Interest Rate</p>
                            <p className="text-xl font-bold">4.2%</p>
                        </div>
                        <div className="p-4 bg-slate-800 rounded-2xl">
                            <p className="text-xs text-slate-400">Monthly Pay</p>
                            <p className="text-xl font-bold">$2,100</p>
                        </div>
                    </div>
                </div>
            </div>
          </div>
        </div>
      </section>
      
      {/* Final CTA */}
      <section className="py-24 text-center">
        <h2 className="text-3xl font-bold mb-8">Ready to start your journey?</h2>
        <Link to="/dashboard">
          <Button size="lg" className="rounded-full px-12 py-6 text-lg">
            Get Started Now
          </Button>
        </Link>
      </section>

      {/* FOOTER */}
      <footer className="bg-white border-t border-gray-100 pt-16 pb-8 px-4">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          {/* Logo and Socials */}
          <div className="space-y-6">
            <h3 className="text-2xl font-bold text-gray-900">
              Budget<span className="text-blue-600">Buddy</span>
            </h3>
            <div className="flex gap-4 text-gray-400">
              <Facebook className="w-5 h-5 cursor-pointer hover:text-blue-600 transition-colors" />
              <Twitter className="w-5 h-5 cursor-pointer hover:text-blue-400 transition-colors" />
              <Instagram className="w-5 h-5 cursor-pointer hover:text-pink-600 transition-colors" />
              <Linkedin className="w-5 h-5 cursor-pointer hover:text-blue-700 transition-colors" />
            </div>
          </div>

          {/* Company Info */}
          <div>
            <h4 className="font-bold text-gray-900 mb-6 uppercase text-sm tracking-widest">Company Info</h4>
            <ul className="space-y-4 text-gray-600 text-sm">
              <li><a href="#" className="hover:text-blue-600">Contact Us</a></li>
              <li><a href="#" className="hover:text-blue-600">About Us</a></li>
              <li><a href="#" className="hover:text-blue-600">Blog</a></li>
              <li><a href="#" className="hover:text-blue-600">FAQs</a></li>
            </ul>
          </div>

          {/* Help */}
          <div>
            <h4 className="font-bold text-gray-900 mb-6 uppercase text-sm tracking-widest">Help</h4>
            <ul className="space-y-4 text-gray-600 text-sm">
              <li><a href="#" className="hover:text-blue-600">Help Center</a></li>
              <li><a href="#" className="hover:text-blue-600">How BudgetBuddy Works?</a></li>
              <li><a href="#" className="hover:text-blue-600">Security Practices</a></li>
              <li><a href="#" className="hover:text-blue-600">Editorial Guidelines</a></li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="font-bold text-gray-900 mb-6 uppercase text-sm tracking-widest">Legal</h4>
            <ul className="space-y-4 text-gray-600 text-sm">
              <li><a href="#" className="hover:text-blue-600">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-blue-600">TX Privacy Policy</a></li>
              <li><a href="#" className="hover:text-blue-600">Terms of Service</a></li>
              <li><a href="#" className="hover:text-blue-600">Data Preferences</a></li>
            </ul>
          </div>
        </div>
        
        <div className="max-w-7xl mx-auto border-t border-gray-50 pt-8 text-center text-gray-400 text-xs">
          <p>© 2026 BudgetBuddy. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}