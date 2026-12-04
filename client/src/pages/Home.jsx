import { useEffect, useState } from "react";
import api, { imgUrl } from "../api";
import { fallback } from "../data";
import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import Skills from "../components/Skills";
import Projects from "../components/Projects";
import Services from "../components/Services";
import Contact from "../components/Contact";
import Footer from "../components/Footer";

export default function Home() {
  const [data, setData] = useState({ ...fallback, settings: {} });

  useEffect(() => {
    api
      .get("/api/portfolio")
      .then((r) =>
        setData({
          skills: r.data.skills,
          projects: r.data.projects,
          services: r.data.services,
          settings: r.data.settings || {},
        })
      )
      .catch(() => {}); // backend off -> keep fallback data
  }, []);
  // apply the admin's site title and circle icon to the browser tab
  useEffect(() => {
    const { favicon, site_title } = data.settings;
    if (site_title) document.title = site_title;
    if (favicon) {
      let link = document.querySelector("link[rel~='icon']");
      if (!link) {
        link = document.createElement("link");
        link.rel = "icon";
        document.head.appendChild(link);
      }
      link.type = "image/png";
      link.href = imgUrl(favicon);
    }
  }, [data.settings]);
  return (
    <div className="relative overflow-x-hidden">
      <Navbar />
      <Hero settings={data.settings} />
      <Skills skills={data.skills} />
      <Projects projects={data.projects} />
      <Services services={data.services} />
      <Contact settings={data.settings} />
      <Footer settings={data.settings} />
    </div>
  );
}