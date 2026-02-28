// components/Landing/social-icon.tsx
import { ReactNode } from "react";

interface SocialIconProps {
  icon: ReactNode;
}

export function SocialIcon({ icon }: SocialIconProps) {
  return (
    <div 
      className="w-10 h-10 rounded-full bg-slate-900 border border-slate-800 
                 flex items-center justify-center text-slate-500 
                 hover:text-blue-400 hover:border-blue-700 hover:shadow-[0_0_15px_rgba(59,130,246,0.3)]
                 transition-all duration-300 cursor-pointer hover:-translate-y-1"
    >
      {icon}
    </div>
  );
}