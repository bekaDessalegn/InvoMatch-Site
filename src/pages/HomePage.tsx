import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { CTA } from "../components/sections/CTA";
import { Features } from "../components/sections/Features";
import { Hero } from "../components/sections/Hero";
import { Pricing } from "../components/sections/Pricing";
import { Quotes } from "../components/sections/Quotes";
import { Stores } from "../components/sections/Stores";
import { Walkthrough } from "../components/sections/Walkthrough";

export function HomePage() {
  const location = useLocation();

  useEffect(() => {
    const id = location.hash.replace(/^#/, "");
    if (!id) return;
    const timer = window.setTimeout(() => {
      document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    }, 0);
    return () => window.clearTimeout(timer);
  }, [location.hash, location.pathname]);

  return (
    <>
      <Hero />
      <Features />
      <Walkthrough />
      <Stores />
      <Pricing />
      <Quotes />
      <CTA />
    </>
  );
}
