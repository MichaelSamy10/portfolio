import { About } from "@/components/About";
import { Contact } from "@/components/Contact";
import { Header } from "@/components/Header";
import { Navbar } from "@/components/Navbar";
import { Projects } from "@/components/Projects";

export default function Home() {
  return (
    <div className="w-full overflow-hidden bg-white text-ink">
      <Navbar />
      <Header />
      <main>
        <Projects />
        <About />
        <Contact />
      </main>
    </div>
  );
}
