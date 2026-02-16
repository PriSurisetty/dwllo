import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import { Home, Mail, Lock, ArrowRight, Chrome } from "lucide-react";
import { supabase } from "../../lib/supabase";

export function Auth() {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleEmailAuth = async (e: React.FormEvent) => {
    e.preventDefault();
    // Logic: 
    // isLogin ? supabase.auth.signInWithPassword : supabase.auth.signUp
    console.log("Authenticating:", email);
    navigate("/dashboard");
  };

  const handleGoogleLogin = async () => {
  const { error } = await supabase.auth.signInWithOAuth({
    provider: 'google',
    options: {
      redirectTo: window.location.origin + '/dashboard',
    },
  });

  if (error) {
    console.error("Error logging in with Google:", error.message);
  }
};

  return (
    <div className="min-h-[calc(100vh-64px)] flex items-center justify-center p-4 bg-gray-50">
      <div className="bg-white p-8 rounded-2xl shadow-xl w-full max-w-md border border-gray-100">
        <div className="text-center mb-8">
          <div className="w-12 h-12 bg-blue-600 rounded-xl flex items-center justify-center mx-auto mb-4">
            <Home className="w-7 h-7 text-white" />
          </div>
          <h1 className="text-2xl font-bold text-gray-900">
            {isLogin ? "Welcome Back" : "Join Budget Buddy"}
          </h1>
          <p className="text-gray-500 mt-2">
            {isLogin ? "Log in to view your matches" : "Create an account to start your profile"}
          </p>
        </div>

        {/* Google Auth Button */}
        <Button 
          variant="outline" 
          className="w-full py-6 mb-6 flex gap-3 border-gray-300 hover:bg-gray-50 transition-all font-medium"
          onClick={handleGoogleLogin}
        >
          <Chrome className="w-5 h-5 text-red-500" />
          Continue with Google
        </Button>

        <div className="relative mb-6">
          <div className="absolute inset-0 flex items-center"><span className="w-full border-t border-gray-200"></span></div>
          <div className="relative flex justify-center text-xs uppercase"><span className="bg-white px-2 text-gray-500">Or continue with email</span></div>
        </div>

        <form onSubmit={handleEmailAuth} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="email">Email Address</Label>
            <div className="relative">
              <Mail className="absolute left-3 top-3 w-4 h-4 text-gray-400" />
              <Input 
                id="email" 
                type="email" 
                placeholder="name@example.com" 
                className="pl-10" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required 
              />
            </div>
          </div>
          <div className="space-y-2">
            <Label htmlFor="password">Password</Label>
            <div className="relative">
              <Lock className="absolute left-3 top-3 w-4 h-4 text-gray-400" />
              <Input 
                id="password" 
                type="password" 
                placeholder="••••••••" 
                className="pl-10" 
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required 
              />
            </div>
          </div>

          <Button type="submit" className="w-full py-6 text-lg shadow-lg shadow-blue-100 transition-all active:scale-[0.98]">
            {isLogin ? "Sign In" : "Create Account"}
            <ArrowRight className="ml-2 w-5 h-5" />
          </Button>
        </form>

        <div className="mt-6 text-center text-sm">
          <p className="text-gray-600">
            {isLogin ? "New to Budget Buddy?" : "Already have an account?"}{" "}
            <button 
              type="button"
              onClick={() => setIsLogin(!isLogin)} 
              className="text-blue-600 font-semibold hover:underline"
            >
              {isLogin ? "Sign up for free" : "Log in here"}
            </button>
          </p>
        </div>
      </div>
    </div>
  );
}