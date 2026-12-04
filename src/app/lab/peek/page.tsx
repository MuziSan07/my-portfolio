import type { Metadata } from "next";
import { Hero } from "@/components/sections/Hero";
import { Work } from "@/components/sections/Work";
import { Services } from "@/components/sections/Services";
import { Process } from "@/components/sections/Process";
import { Proof } from "@/components/sections/Proof";
import { About } from "@/components/sections/About";
import { Faq } from "@/components/sections/Faq";
import { Contact } from "@/components/sections/Contact";
import { Peekers } from "@/components/lab/Peekers";

// Experiment only. Not linked, not in the sitemap, blocked in robots. Delete src/app/lab and src/components/lab to remove.
export const metadata: Metadata = { title: "Lab: peekers", robots: { index: false, follow: false } };

export default function PeekLab() {
  return (
    <>
      <Peekers minGap={2500} maxGap={6000} />
      <Hero />
      <Work />
      <Services />
      <Process />
      <Proof />
      <About />
      <Faq />
      <Contact />
    </>
  );
}
