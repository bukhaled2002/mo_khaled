import { Button } from "@/components/ui/button";
import { FadeIn } from "@/components/ui/FadeIn";

export default function Footer() {
  return (
    <section
      className="relative min-h-[30rem] bg-cover bg-center flex items-center justify-center p-10 max-w-8xl mx-auto"
      style={{ backgroundImage: "url('/images/footer-bg.jpg')" }}
    >
      {/* Gradient overlay */}
      <div
        className="bg-[linear-gradient(252.84deg,#141B26_32%,#3890E6_78%)] opacity-75
                        absolute inset-0 
                        pointer-events-none"
      />

      {/* Content above gradient */}
      <FadeIn direction="up" delay={0.3}>
        <div className="relative z-10 text-white p-8 text-center space-y-4">
          {" "}
          <h2>Ready to Build Your Next Website?</h2>
          <p>
            Let’s turn your ideas into a powerful digital presence. Whether it’s
            a portfolio, business website, or full-scale application — I’m here
            to bring it to life.
          </p>
          <Button>Start Your Project</Button>
        </div>
      </FadeIn>
    </section>
  );
}
