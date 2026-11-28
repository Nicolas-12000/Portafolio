import { Hero } from "@/components/home/Hero";
import { Cases } from "@/components/home/Cases";
import { Method } from "@/components/home/Method";
import { AboutMe } from "@/components/home/AboutMe";

export default function Home() {
  return (
    <div className="flex flex-col gap-[72px] lg:gap-[112px]">
      <Hero />
      <Cases />
      <Method />
      <AboutMe />
    </div>
  );
}
