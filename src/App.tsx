import { Routes, Route } from "react-router-dom";
import Layout from "@/components/layout/Layout";
import Home from "@/pages/Home";
import Work from "@/pages/Work";
import Project from "@/pages/Project";
import Career from "@/pages/Career";
import Contact from "@/pages/Contact";
import NotFound from "@/pages/NotFound";
import { useEffect } from "react";
import { useTranslation } from "react-i18next";

export default function App() {
  const { i18n } = useTranslation();

  useEffect(() => {
    document.documentElement.lang = i18n.language;
    document.documentElement.setAttribute("translate", "no");
    document.documentElement.classList.add("notranslate");

    document.body.setAttribute("translate", "no");
    document.body.classList.add("notranslate");

    const root = document.getElementById("root");
    root?.setAttribute("translate", "no");
    root?.classList.add("notranslate");
  }, [i18n.language]);
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Home />} />
        <Route path="/work" element={<Work />} />
        <Route path="/project/:slug" element={<Project />} />
        <Route path="/career" element={<Career />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}
