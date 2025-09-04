"use client";
import React from "react";
import Hero from "./_components/Hero";
import Portfolio from "./_components/Portfolio";
import Skills from "./_components/Skills";
import Journey from "./_components/Journey";
import Testimonials from "./_components/Testimonials";

export default function Page() {
  return (
    <>
      <Hero />
      <Portfolio />
      <Journey />
      <Skills />
      <Testimonials />
    </>
  );
}
