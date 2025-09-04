import { Button } from "@/components/ui/button";
import { FadeIn } from "@/components/ui/FadeIn";
import React from "react";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex w-full flex-col items-start justify-start overflow-hidden bg-[#1E3048] bg-[radial-gradient(circle,rgba(30,48,72,1)_0%,rgba(23,32,47,1)_35%,#0d131c_100%)]">
      {/* <HeroBackground /> */}
      <div className="h-full py-33 container m-auto w-full flex flex-col space-y-4 px-10">
        <FadeIn direction="right" delay={0.1}>
          <h1 className="relative z-10 mx-auto max-w-2xl md:max-w-4xl text-center dark:text-neutral-100 text-5xl lg:text-7xl">
            Building Modern, Fast & Scalable Websites That Grow Your Business{" "}
          </h1>
        </FadeIn>
        <FadeIn direction="right" delay={0.3}>
          <p className="relative z-10 mx-auto mt-4 max-w-xl text-center text-neutral-800 dark:text-neutral-300 text-md">
            I’m Mohamed Khaled, a freelance web developer passionate about
            turning ideas into functional, user-friendly, and visually striking
            digital experiences. From sleek landing pages to powerful full-stack
            applications, I help businesses and individuals create an online
            presence that truly stands out.
          </p>
        </FadeIn>
        <div className="m-auto">
          <FadeIn direction="up" delay={0.4}>
            <div className="flex gap-4 m-auto mt-4">
              <Button size={"lg"}>Lets Work together</Button>
              <Button size={"lg"} variant={"outline"}>
                View my work
              </Button>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
