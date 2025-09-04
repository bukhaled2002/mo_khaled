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
      <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4 items-center justify-center">
        {steps.map((step, index) => {
          return (
            <FadeIn
              className="flex-1 w-full"
              key={step.id}
              direction="right"
              delay={0.2 + index * 0.1} // Stagger each step's animation
            >
              <Card className="p-8 flex-col gap-4 lg:min-h-90">
                <step.icon className="size-12 md:size-14" />
                <h4 className="text-3xl md:text-3xl lg:text-4xl font-semibold">
                  {step.title}
                </h4>
                <p className="text-muted-foreground text-[14px] md:text-[16px] lg:text-[18px]">
                  {step.description}
                </p>
              </Card>
            </FadeIn>
          );
        })}
      </div>

      <FadeIn delay={0.4} direction="right">
        <Button size={"lg"} className="mt-10">
          Start Your Project Today
        </Button>
      </FadeIn>
    </section>
  );
}
