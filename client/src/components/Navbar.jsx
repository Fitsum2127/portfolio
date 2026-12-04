import { useState } from "react";
import { FiMenu, FiX } from "react-icons/fi";

const links = [
  ["Home", "#home"],
  ["Skills", "#skills"],
  ["Portfolio", "#portfolio"],
  ["Services", "#services"],
  ["Contact", "#contact"],
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed top-0 inset-x-0 z-50 backdrop-blur-lg bg-gradient-to-b from-bg/90 to-bg/40 border-b border-white/5">
      <div className="max-w-7xl mx-auto flex items-center justify-between px-5 py-4">
        <a href="#home" className="font-display text-2xl md:text-3xl font-bold tracking-[0.3em]">
          FITSUM<span className="text-primary">.</span>
        </a>

        <nav className="hidden md:flex items-center gap-8">
          {links.map(([label, href]) => (
            <a key={label} href={href} className="text-xs tracking-[0.2em] uppercase text-white/80 hover:text-primary transition">
              {label}
            </a>
          ))}
          <a href="#contact" className="border-2 border-white rounded-full px-5 py-2 text-sm font-semibold hover:bg-primary hover:border-primary hover:text-bg transition">
            Let's Talk
          </a>
        </nav>

        <button className="md:hidden text-2xl" onClick={() => setOpen(!open)}>
          {open ? <FiX /> : <FiMenu />}
        </button>
      </div>

      {open && (
        <div className="md:hidden flex flex-col gap-4 px-5 pb-5">
          {links.map(([label, href]) => (
            <a key={label} href={href} onClick={() => setOpen(false)} className="uppercase tracking-widest text-sm text-white/80">
              {label}
            </a>
          ))}
        </div>
      )}
    </header>
  );
}