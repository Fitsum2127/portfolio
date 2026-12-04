import { FaHtml5, FaCss3Alt, FaJs, FaReact, FaNodeJs, FaGithub, FaLinkedin, FaTelegram, FaWhatsapp } from "react-icons/fa";
import { SiMysql, SiTailwindcss, SiExpress } from "react-icons/si";
import { FiMonitor, FiPenTool, FiZap, FiSmartphone, FiServer, FiSearch } from "react-icons/fi";

export const skillIcons = {
  html: FaHtml5, css: FaCss3Alt, js: FaJs, react: FaReact, node: FaNodeJs,
  express: SiExpress, mysql: SiMysql, tailwind: SiTailwindcss,
};

export const serviceIcons = {
  web: FiMonitor, design: FiPenTool, speed: FiZap,
  mobile: FiSmartphone, app: FiServer, seo: FiSearch,
};

export const socialDefs = [
  { key: "linkedin", Icon: FaLinkedin, label: "LinkedIn" },
  { key: "github", Icon: FaGithub, label: "GitHub" },
  { key: "whatsapp", Icon: FaWhatsapp, label: "WhatsApp" },
  { key: "telegram", Icon: FaTelegram, label: "Telegram" },
];