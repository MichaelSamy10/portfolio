import { About } from "@/components/About";
import { Contact } from "@/components/Contact";
import { Cv } from "@/components/Cv";
import { Header } from "@/components/Header";
import { Projects } from "@/components/Projects";

export default function Home() {
  return (
    <div className="w-full overflow-hidden bg-white text-ink">
      <Header />
      <main>
        <Projects />
        <About />
        <Cv />
        <Contact />
      </main>
    </div>
  );
}
