import { useEffect, useState } from "react";
import { FiHome, FiBriefcase, FiGlobe } from "react-icons/fi";
import { FaRegLightbulb, FaRegAddressBook } from "react-icons/fa";
import api, { imgUrl } from "../api";

const links = [
  { id: "home", label: "Home", Icon: FiHome },
  { id: "skills", label: "Skills", Icon: FaRegLightbulb },
  { id: "portfolio", label: "Portfolio", Icon: FiBriefcase },
  { id: "services", label: "Services", Icon: FiGlobe },
  { id: "contact", label: "Contact", Icon: FaRegAddressBook },
];

export default function Navbar({ settings: given }) {
  const [open, setOpen] = useState(false);
  const [fetched, setFetched] = useState({});
  const settings = { ...fetched, ...(given || {}) };

  useEffect(() => {
    api.get("/api/portfolio").then((r) => setFetched(r.data.settings || {})).catch(() => {});
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => (document.body.style.overflow = "");
  }, [open]);

  const go = (id) => {
    setOpen(false);
    setTimeout(() => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" }), 50);
  };

  const fullName = `${settings.hero_first || "Fitsum"} ${settings.hero_last || "Erbaye"}`;

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-40 bg-bg/60 backdrop-blur-md">
        <nav className="mx-auto flex max-w-[88rem] items-center justify-between px-5 py-4 md:px-8">
          <button onClick={() => go("home")} className="font-neon text-2xl font-black tracking-[0.3em] text-white">
            FITSUM<span className="text-primary">.</span>
          </button>

          <ul className="hidden items-center gap-9 md:flex">
            {links.map((l) => (
              <li key={l.id}>
                <button onClick={() => go(l.id)} className="text-sm uppercase tracking-[0.25em] text-white/90 transition hover:text-primary">
                  {l.label}
                </button>
              </li>
            ))}
            <li>
              <button onClick={() => go("contact")} className="rounded-full border-2 border-white px-6 py-2 font-bold text-white transition hover:bg-white hover:text-bg">
                Let's Talk
              </button>
            </li>
          </ul>

          <button onClick={() => setOpen(true)} aria-label="Open menu" className="space-y-1.5 md:hidden">
            <span className="block h-0.5 w-7 bg-white" />
            <span className="block h-0.5 w-7 bg-white" />
            <span className="block h-0.5 w-7 bg-white" />
          </button>
        </nav>
      </header>

      {/* Mobile drawer */}
      <div className={`fixed inset-0 z-50 md:hidden ${open ? "" : "pointer-events-none"}`}>
        <div
          onClick={() => setOpen(false)}
          className={`absolute inset-0 bg-black/40 backdrop-blur-md transition-opacity duration-300 ${open ? "opacity-100" : "opacity-0"}`}
        />
        <button
          onClick={() => setOpen(false)}
          aria-label="Close menu"
          className={`absolute right-4 top-3 text-4xl leading-none text-white transition-opacity ${open ? "opacity-100" : "opacity-0"}`}
        >
          ×
        </button>

        <aside
          className={`absolute left-0 top-0 h-full w-[62%] max-w-[16rem] overflow-hidden rounded-r-xl bg-[#eeeeee] shadow-2xl transition-transform duration-300 ${
            open ? "translate-x-0" : "-translate-x-full"
          }`}
        >
          <div className="bg-[#02002f] px-4 pb-4 pt-5">
            <div className="h-14 w-14 overflow-hidden rounded-full bg-yellow-400">
              {settings.hero_image && (
                <img
                  key={settings.hero_image}
                  src={imgUrl(settings.hero_image)}
                  alt=""
                  className="h-full w-full object-cover object-top"
                  onError={(e) => (e.currentTarget.style.display = "none")}
                />
              )}
            </div>
            <h3 className="mt-3 text-base font-bold leading-tight text-white">{fullName}</h3>
            <p className="mt-0.5 truncate text-xs text-white/50">{settings.email || ""}</p>
          </div>

          <ul className="px-4 py-2">
            {links.map(({ id, label, Icon }) => (
              <li key={id}>
                <button onClick={() => go(id)} className="flex w-full items-center gap-4 py-3.5 text-left text-base font-medium text-[#02002f]">
                  <Icon className="text-xl" />
                  {label}
                </button>
              </li>
            ))}
          </ul>
        </aside>
      </div>
    </>
  );
}