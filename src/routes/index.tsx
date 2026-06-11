import { createFileRoute } from "@tanstack/react-router";
import { ParticleField } from "@/components/ParticleField";
import { AuroraBg } from "@/components/AuroraBg";
import { Nav } from "@/components/Nav";
import { Loader } from "@/components/Loader";
import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { Projects } from "@/components/sections/Projects";
import { Education } from "@/components/sections/Education";
import { Tools } from "@/components/sections/Tools";
import { Resume } from "@/components/sections/Resume";
import { Contact } from "@/components/sections/Contact";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Bala Kumar — Creative Technologist & Motion Designer" },
      { name: "description", content: "Portfolio of Bala Kumar — developer, designer, and motion artist crafting cinematic interfaces, 3D experiences, and brand-defining digital products." },
      { property: "og:title", content: "Bala Kumar - portfoilio" },
      { property: "og:description", content: "Cinematic interfaces, 3D experiences, and brand-defining digital products." },
       { property: "og:image", content: "/assets/logo/Bala_logo.png" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <div className="dark relative min-h-screen overflow-x-hidden bg-background text-foreground">
      <Loader />
      <AuroraBg />
      <ParticleField />
      <Nav />
      <main className="relative z-10">
        <Hero />
        <About />
        <Education />
        <Projects />
        <Tools />
        <Resume />
        <Contact />
      </main>
    </div>
  );
}
