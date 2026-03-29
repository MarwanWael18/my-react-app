import ScrollReveal from "@/components/ScrollReveal";

export default function About() {
  return (
    <div className="min-h-screen pt-24 pb-16">
      <div className="container mx-auto px-4 max-w-2xl">
        <ScrollReveal>
          <div className="text-center mb-12">
            <span className="text-primary text-xs font-medium uppercase tracking-widest">About</span>
            <h1 className="font-display text-4xl md:text-5xl font-bold text-foreground mt-2">Our Story</h1>
          </div>
        </ScrollReveal>

        <ScrollReveal>
          <div className="space-y-6 text-muted-foreground leading-relaxed">
            <p>
              NEXUS was founded with a simple mission: to bring the world's finest technology directly to enthusiasts and professionals who demand the best.
            </p>
            <p>
              We carefully curate every product in our collection, testing each one to ensure it meets our rigorous standards for performance, build quality, and design. From hand-built gaming PCs to precision-engineered peripherals, every item represents the pinnacle of modern technology.
            </p>
            <p className="text-foreground font-display text-xl font-semibold">
              "Performance without compromise."
            </p>
            <p>
              Our team of engineers and tech enthusiasts works directly with leading manufacturers to bring you exclusive products and configurations you won't find anywhere else. We believe that great technology should be accessible, beautifully designed, and built to last.
            </p>
            <p>
              Based in San Francisco, we ship worldwide with complimentary delivery on orders over $500. Every product comes with our 3-year premium warranty and dedicated customer support.
            </p>
          </div>
        </ScrollReveal>
      </div>
    </div>
  );
}
