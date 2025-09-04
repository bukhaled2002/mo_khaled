import { projects } from "@/app/constants";
import { Card } from "@/components/ui/card";
import { FadeIn } from "@/components/ui/FadeIn";
import React from "react";
import SectionHeader from "./SectionHeader";

export default function Portfolio() {
  return (
    <section className="py-33 px-10">
      <SectionHeader
        title="Innovate"
        headTitle="Transforming Ideas into Digital Experiences"
        description=" Each project reflects my ability to design and develop solutions
            that solve problems, engage users, and help businesses grow. From
            websites to web apps, here are some highlights of what I’ve built.
       "
      />
      <FadeIn direction="right" delay={0.5}>
        <div className="flex gap-6 py-10 flex-row flex-wrap justify-center">
          {projects.map((item, index) => (
            <Card
              key={index}
              className="relative w-100 h-100 overflow-hidden flex justify-end p-0"
            >
              {/*image  */}
              <div className="relative h-full w-full">
                <img
                  src={item.image}
                  alt={item.title}
                  className="absolute inset-0 w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-card  to-transparent" />
              </div>
              {/* Gradient overlay */}

              {/* text */}

              <div className="relative z-10 p-4 text-white text-center">
                <h1 className="text-2xl">{item.title}</h1>
                <p className="text-[14px] mt-2">{item.description}</p>
              </div>
            </Card>
          ))}
        </div>
      </FadeIn>
    </section>
  );
}
