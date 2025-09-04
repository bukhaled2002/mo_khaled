import { FadeIn } from "@/components/ui/FadeIn";
import React from "react";
type PropTypes = {
  title?: string;
  headTitle?: string;
  description?: string;
  align?: "center" | "start";
};

export default function SectionHeader({
  align = "center",
  title,
  headTitle,
  description,
}: PropTypes) {
  return (
    <div
      className={`flex flex-col w-full justify-center space-y-4 ${
        align === "center"
          ? "items-center text-center"
          : "items-start text-left"
      }`}
    >
      <FadeIn direction="right" delay={0.1}>
        <span>{title}</span>
      </FadeIn>
      <FadeIn direction="right" delay={0.2}>
        <h1 className="max-w-[800px] text-5xl md:text-7xl">{headTitle}</h1>
      </FadeIn>
      <FadeIn direction="right" delay={0.3}>
        <p className="text-muted-foreground max-w-3xl text-lg md:text-xl">
          {description}{" "}
        </p>
      </FadeIn>
    </div>
  );
}
