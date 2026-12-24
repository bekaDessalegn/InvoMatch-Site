import { PageTitle } from "../components/PageTitle";
import { CTA } from "../components/sections/CTA";
import { Download } from "../components/sections/Download";
import { Features } from "../components/sections/Features";
import { Hero } from "../components/sections/Hero";
import { HowItWorks } from "../components/sections/HowItWorks";
import { Pricing } from "../components/sections/Pricing";
import { Quotes } from "../components/sections/Quotes";
import { Stores } from "../components/sections/Stores";

export function HomePage() {
  return (
    <>
      <PageTitle />
      <Hero />
      <HowItWorks />
      <Features />
      <Stores />
      <Pricing />
      <Quotes />
      <Download />
      <CTA />
    </>
  );
}
