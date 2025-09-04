import { projects } from "@/app/constants";
import { Card } from "@/components/ui/card";
import { FadeIn } from "@/components/ui/FadeIn";
import React from "react";
import SectionHeader from "./SectionHeader";

export default function Portfolio() {
  return (
    <section className="py-20 px-10 max-w-8xl mx-auto">
      <SectionHeader
        title="Innovate"
        headTitle="Transforming Ideas into Digital Experiences"
        description=" Each project reflects my ability to design and develop solutions
            that solve problems, engage users, and help businesses grow. From
            websites to web apps, here are some highlights of what I’ve built.
       "
      />
      <div className="flex gap-6 py-10 flex-row flex-wrap justify-center">
        {projects.map((item, index) => (
          <FadeIn
            key={index}
            direction="right"
            delay={0.2 + index * 0.1} // optional staggered delay
          >
            <Card className="relative w-full h-100 overflow-hidden flex justify-end p-0">
              {/* Image */}
              <div className="relative h-full w-full">
                <img
                  src={item.image}
                  alt={item.title}
                  className="absolute inset-0 w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-card to-transparent" />
              </div>

              {/* Text */}
              <div className="relative z-10 p-6 text-white text-center">
                <h1 className="text-3xl font-semibold">{item.title}</h1>
                <p className="text-[14px] mt-2 text-muted-foreground max-w-[290px] mx-auto">
                  {item.description}
                </p>
              </div>
            </Card>
          </FadeIn>
        ))}
      </div>
    </section>
  );
}
