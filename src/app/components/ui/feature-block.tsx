// components/Landing/FeatureBlock.tsx
import { motion } from "framer-motion";
import { ReactNode } from "react";

interface FeatureBlockProps {
  icon: ReactNode;
  iconBg: string;
  title: string;
  description: { icon?: ReactNode; title: string; text: string }[];
  visual: ReactNode;
  reverse?: boolean;
}

export function FeatureBlock({ icon, iconBg, title, description, visual, reverse }: FeatureBlockProps) {
  return (
    <div className={`flex flex-col ${reverse ? 'md:flex-row-reverse' : 'md:flex-row'} items-center gap-16 mb-32 last:mb-0`}>
      <motion.div 
        initial={{ opacity: 0, x: reverse ? 40 : -40 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="flex-1 space-y-6"
      >
        <div className={`inline-block p-4 ${iconBg} text-white rounded-2xl shadow-lg`}>
          {icon}
        </div>
        <h3 className="text-4xl font-bold text-white tracking-tight">{title}</h3>
        <div className="space-y-6">
          {description.map((item, i) => (
            <div key={i} className="flex gap-4">
              {item.icon && <div className="mt-1 shrink-0">{item.icon}</div>}
              <div>
                <p className="font-bold text-lg text-slate-100">{item.title}</p>
                <p className="text-slate-400 leading-relaxed">{item.text}</p>
              </div>
            </div>
          ))}
        </div>
      </motion.div>
      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        className="flex-1 w-full"
      >
        {visual}
      </motion.div>
    </div>
  );
}