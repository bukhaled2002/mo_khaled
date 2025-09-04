import { FadeIn } from "@/components/ui/FadeIn";
import SectionHeader from "./SectionHeader";
import { Card } from "@/components/ui/card";
import { skills, steps } from "@/app/constants";
import { Button } from "@/components/ui/button";

export default function Skills() {
  return (
    <section className="py-20 px-10 max-w-8xl mx-auto">
      <SectionHeader
        title={"Innovative"}
        align="start"
        headTitle={"Skills That Bring Ideas to Life"}
        description={
          "With a strong foundation in modern web technologies, I craft websites that are not only visually appealing but also responsive, secure, and optimized for performance. Whether it’s frontend design, backend logic, or full-stack solutions, I combine technical expertise with creativity to deliver results that meet your goals."
        }
      />
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-6">
        {skills.map((skill, index) => (
          <FadeIn
            key={index}
            direction="right"
            className="min-h-70"
            delay={0.2 + index * 0.1} // stagger the animations
          >
            <Card className="p-8 flex-col gap-4 h-full">
              <skill.icon className="size-12 md:size-14" />
              <h4 className="text-3xl md:text-4xl font-semibold">
                {skill.title}
              </h4>
              <p className="text-muted-foreground text-[15px] md:text-[17px]">
                {skill.description}
              </p>
            </Card>
          </FadeIn>
        ))}
      </div>

      <FadeIn direction="right" delay={0.4}>
        <Button size={"lg"} className="mt-10">
          See How I work
        </Button>
      </FadeIn>
    </section>
  );
}
