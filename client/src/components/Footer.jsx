import { FiPhone, FiMail, FiMapPin } from "react-icons/fi";
import { socialDefs } from "../icons";

export default function Footer({ settings = {} }) {
  const items = [
    settings.phone && { Icon: FiPhone, text: settings.phone, href: `tel:${settings.phone.replace(/\s/g, "")}` },
    settings.email && { Icon: FiMail, text: settings.email, href: `mailto:${settings.email}` },
    settings.address && { Icon: FiMapPin, text: settings.address },
  ].filter(Boolean);
  const socials = socialDefs.filter((s) => settings[s.key]);

  return (
    <footer className="border-t border-white/10 py-12 px-5 text-center">
      <a href="#home" className="font-heading text-2xl tracking-[0.3em]">
        FITSUM<span className="text-primary">.</span>
      </a>

      {items.length > 0 && (
        <ul className="flex flex-wrap justify-center gap-x-8 gap-y-3 mt-6 text-sm text-white/75">
          {items.map(({ Icon, text, href }, i) => (
            <li key={i}>
              {href ? (
                <a href={href} className="inline-flex items-center gap-2 hover:text-primary transition">
                  <Icon className="text-primary" /> {text}
                </a>
              ) : (
                <span className="inline-flex items-center gap-2">
                  <Icon className="text-primary" /> {text}
                </span>
              )}
            </li>
          ))}
        </ul>
      )}

      {socials.length > 0 && (
        <div className="flex justify-center gap-5 mt-5 text-2xl text-white/70">
          {socials.map(({ key, Icon, label }) => (
            <a key={key} href={settings[key]} target="_blank" rel="noreferrer" aria-label={label} className="hover:text-primary hover:-translate-y-1 transition">
              <Icon />
            </a>
          ))}
        </div>
      )}

      <p className="mt-8 text-white/50 text-xs">© {new Date().getFullYear()} Fitsum Erbaye. All rights reserved.</p>
    </footer>
  );
}