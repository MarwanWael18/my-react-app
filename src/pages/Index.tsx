import { Link } from "react-router-dom";
import heroBg from "@/assets/hero-bg.jpg";
import { products } from "@/data/products";
import ProductCard from "@/components/ProductCard";
import ScrollReveal from "@/components/ScrollReveal";
import { ArrowRight, Zap, Shield, Truck } from "lucide-react";

export default function Index() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <img
          src={heroBg}
          alt=""
          className="absolute inset-0 w-full h-full object-cover scale-110 animate-float"
          width={1920}
          height={1080}
        />
        <div className="absolute inset-0 bg-background/60" />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent" />

        <div className="relative z-10 text-center space-y-6 px-4 max-w-3xl mx-auto animate-fade-in-up">
          <span className="inline-block px-4 py-1.5 rounded-full border border-primary/30 bg-primary/5 text-primary text-xs font-medium tracking-wider uppercase">
            New Collection 2026
          </span>
          <h1 className="font-display text-4xl md:text-6xl lg:text-7xl font-bold text-foreground leading-tight">
            Experience Technology{" "}
            <span className="text-primary text-glow">Like Never Before</span>
          </h1>
          <p className="text-muted-foreground text-lg md:text-xl max-w-xl mx-auto">
            High-performance computers, monitors, keyboards, and graphic cards — engineered for the future.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-2">
            <Link
              to="/products"
              className="inline-flex items-center gap-2 px-8 py-3.5 bg-primary text-primary-foreground rounded-full font-medium btn-glow"
            >
              Shop Now
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              to="/about"
              className="inline-flex items-center gap-2 px-8 py-3.5 border border-border rounded-full text-foreground font-medium hover:border-primary/30 transition-all"
            >
              Learn More
            </Link>
          </div>
        </div>
      </section>

      {/* Trust bar */}
      <section className="border-y border-border py-12">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { icon: Zap, title: "Lightning Fast", desc: "Next-gen performance for demanding workflows" },
              { icon: Shield, title: "3 Year Warranty", desc: "Premium protection on every product" },
              { icon: Truck, title: "Free Shipping", desc: "Complimentary delivery on orders over $500" },
            ].map(({ icon: Icon, title, desc }) => (
              <div key={title} className="flex items-center gap-4 justify-center">
                <div className="w-12 h-12 rounded-xl bg-primary/10 border border-primary/10 flex items-center justify-center">
                  <Icon className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <h3 className="font-display font-semibold text-foreground">{title}</h3>
                  <p className="text-sm text-muted-foreground">{desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="container mx-auto px-4 py-24">
        <ScrollReveal>
          <div className="text-center mb-16">
            <span className="text-primary text-xs font-medium uppercase tracking-widest">Featured</span>
            <h2 className="font-display text-3xl md:text-5xl font-bold text-foreground mt-2">
              Premium Products
            </h2>
            <p className="text-muted-foreground max-w-md mx-auto mt-4">
              Handpicked selection of our finest hardware, built for professionals and enthusiasts.
            </p>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {products.map((product, i) => (
            <ScrollReveal key={product.id}>
              <ProductCard product={product} index={i} />
            </ScrollReveal>
          ))}
        </div>

        <ScrollReveal className="text-center mt-12">
          <Link
            to="/products"
            className="inline-flex items-center gap-2 text-primary font-medium text-sm hover:gap-3 transition-all"
          >
            View All Products
            <ArrowRight className="w-4 h-4" />
          </Link>
        </ScrollReveal>
      </section>

      {/* CTA Section */}
      <section className="border-t border-border py-24">
        <ScrollReveal className="container mx-auto px-4 text-center max-w-2xl">
          <h2 className="font-display text-3xl md:text-5xl font-bold text-foreground mb-4">
            Ready to Upgrade?
          </h2>
          <p className="text-muted-foreground max-w-lg mx-auto mb-8">
            Join thousands of professionals who trust NEXUS for their premium tech needs. Free shipping on all orders over $500.
          </p>
          <Link
            to="/products"
            className="inline-flex items-center gap-2 px-8 py-3.5 bg-primary text-primary-foreground rounded-full font-medium btn-glow"
          >
            Start Shopping
            <ArrowRight className="w-4 h-4" />
          </Link>
        </ScrollReveal>
      </section>

      {/* Footer */}
      <footer className="border-t border-border py-8">
        <div className="container mx-auto px-4 text-center text-muted-foreground text-sm">
          © 2026 NEXUS. All rights reserved.
        </div>
      </footer>
    </div>
  );
}
