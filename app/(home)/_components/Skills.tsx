import { FadeIn } from "@/components/ui/FadeIn";
import SectionHeader from "./SectionHeader";
import { Card } from "@/components/ui/card";
import { skills, steps } from "@/app/constants";
import { Button } from "@/components/ui/button";

export default function Skills() {
  return (
    <section className="py-20 px-10 max-w-8xl mx-auto">
      <SectionHeader
        title={"Proccess"}
        align="start"
        headTitle={"Your Journey to a Stunning Website"}
        description={
          "From the first conversation to the final launch, I follow a straightforward 3-step workflow that keeps projects transparent, collaborative, and results-driven."
        }
      />
      <FadeIn direction="right" delay={0.5}>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-6 ">
          {skills.map((skill, indx) => {
            return (
              <Card key={indx} className="p-8 flex-col gap-4 min-h-70">
                <skill.icon className="size-14" />
                <h4 className="text-4xl font-semibold">{skill.title}</h4>
                <p className="text-muted-foreground text-[17px]">
                  {skill.description}
                </p>
              </Card>
            );
          })}
        </div>
      </FadeIn>

      <FadeIn direction="right" delay={0.6}>
        <Button size={"lg"} className="mt-10">
          See How I work
        </Button>
      </FadeIn>
    </section>
  );
}
