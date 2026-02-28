// components/Landing/FooterColumn.tsx
interface FooterColumnProps {
  title: string;
  links: string[];
}

export function FooterColumn({ title, links }: FooterColumnProps) {
  return (
    <div className="flex flex-col">
      <h4 className="font-bold text-slate-200 mb-6 uppercase text-[10px] tracking-[0.2em] opacity-80">
        {title}
      </h4>
      <ul className="space-y-4">
        {links.map((link) => (
          <li key={link}>
            <a 
              href="#" 
              className="text-slate-500 hover:text-blue-400 transition-all duration-300 text-sm hover:pl-1"
            >
              {link}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}