import { FadeIn } from "@/components/ui/FadeIn";
import SectionHeader from "./SectionHeader";
import { steps } from "@/app/constants";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default function Journey() {
  return (
    <section className="py-20 px-10 max-w-8xl mx-auto">
      <SectionHeader
        align={"start"}
        title={"Proccess"}
        headTitle={"Your Journey to a Stunning Website"}
        description={
          "From the first conversation to the final launch, I follow a straightforward 3-step workflow that keeps projects transparent, collaborative, and results-driven."
        }
      />

      <FadeIn direction="right" delay={0.5}>
        <div className="mt-6 flex flex-col md:flex-row gap-4 items-center justify-center">
          {steps.map((step) => {
            return (
              <Card key={step.id} className="p-8 flex-col gap-4 flex-1 h-90">
                <step.icon className="size-14" />
                <h4 className="text-4xl font-semibold">{step.title}</h4>
                <p className="text-muted-foreground text-[17px]">
                  {step.description}
                </p>
              </Card>
            );
          })}
        </div>
      </FadeIn>
      <FadeIn delay={0.6} direction="right">
        <Button size={"lg"} className="mt-10">
          Start Your Project Today
        </Button>
      </FadeIn>
    </section>
  );
}
