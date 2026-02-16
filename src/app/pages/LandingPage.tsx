import { Link } from "react-router-dom";
import { Button } from "../components/ui/button";
import { Calculator, Search, Home as HomeIcon, ArrowRight, LogIn } from "lucide-react";

export function LandingPage() {
  return (
    <div className="bg-white">
      {/* Hero Section */}
      <section className="py-20 px-4 text-center bg-gradient-to-b from-blue-50 to-white">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-6xl font-extrabold text-gray-900 mb-6 tracking-tight">
            Budget <span className="text-blue-600">Buddy</span>
          </h1>
          <p className="text-2xl text-gray-600 mb-10 max-w-2xl mx-auto">
            Stop guessing what you can afford. Get matched with homes based on your real financial DNA.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Link to="/dashboard">
              <Button size="lg" className="text-lg px-8 py-7 rounded-xl shadow-xl hover:scale-105 transition-transform">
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
          <h2 className="text-3xl font-bold text-gray-900">How to get started</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center">
          <div className="flex flex-col items-center">
            <div className="w-16 h-16 bg-blue-100 text-blue-600 rounded-2xl flex items-center justify-center mb-6">
              <Calculator className="w-8 h-8" />
            </div>
            <h3 className="text-xl font-semibold mb-3">1. Analyze Your Budget</h3>
            <p className="text-gray-600">Complete a 2-minute quiz about your income, debts, and savings goals.</p>
          </div>

          <div className="flex flex-col items-center">
            <div className="w-16 h-16 bg-green-100 text-green-600 rounded-2xl flex items-center justify-center mb-6">
              <HomeIcon className="w-8 h-8" />
            </div>
            <h3 className="text-xl font-semibold mb-3">2. Discover Matches</h3>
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
    </div>
  );
}