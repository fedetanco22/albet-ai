import { Nav } from "@/components/nav";
import { Hero } from "@/components/hero";
import { Divider } from "@/components/divider";
import { Problem } from "@/components/problem";
import { What } from "@/components/what";
import { Process } from "@/components/process";
import { Pricing } from "@/components/pricing";
import { Automations } from "@/components/automations";
import { About } from "@/components/about";
import { CTA } from "@/components/cta";
import { Footer } from "@/components/footer";
import { JsonLd } from "@/components/json-ld";

export default function Home() {
  return (
    <>
      <Nav />
      <Hero />
      <Divider />
      <Problem />
      <Divider />
      <What />
      <Divider />
      <Process />
      <Divider />
      <Pricing />
      <Divider />
      <Automations />
      <Divider />
      <About />
      <Divider />
      <CTA />
      <Footer />
      <JsonLd />
    </>
  );
}
