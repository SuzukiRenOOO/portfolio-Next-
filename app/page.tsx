import { Encryption } from "@/components/main/encryption";
import { Hero } from "@/components/main/hero";
import { Projects } from "@/components/main/projects";
import { スキル } from "@/components/main/skills";
import { ModernTechExperience } from "@/components/main/experience";

export default function Home() {
  return (
    <main className="h-full w-full">
      <div className="flex flex-col gap-20">
        <Hero />
        <スキル />
        <ModernTechExperience />
        <Encryption />
        <Projects />
      </div>
    </main>
  );
}
