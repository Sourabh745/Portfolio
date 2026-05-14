import { client } from "@/lib/sanity";
import { ALL_PROJECTS_QUERY } from "@/lib/queries";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Skills from "@/components/Skills";
import Projects from "@/components/Projects";
import Experience from "@/components/Experience";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export const revalidate = 60;

export default async function Home() {
   
    const projects = await client.fetch(ALL_PROJECTS_QUERY);

  return (
    <main>
      <Navbar />
      <Hero />
      <About />
      <Skills />
      <Projects projects={projects} />
      <Experience />
      <Contact />
      <Footer />
    </main>
  );
}