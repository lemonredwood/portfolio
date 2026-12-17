import Nav from "@/components/nav";
import Hero from "@/components/hero";
import Work from "@/components/work";
import Experience from "@/components/experience";
import Skills from "@/components/skills";
import Contact from "@/components/contact";
import Footer from "@/components/footer";
import JsonLd from "@/components/json-ld";

export default function Home() {
  return (
    <>
      <JsonLd />
      <Nav />
      <main id="main" tabIndex={-1}>
        <Hero />
        <Work />
        <Experience />
        <Skills />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
