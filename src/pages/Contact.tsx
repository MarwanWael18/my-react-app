import ScrollReveal from "@/components/ScrollReveal";
import { useState } from "react";
import { Mail, MapPin, Phone } from "lucide-react";

export default function Contact() {
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <div className="min-h-screen pt-24 pb-16">
      <div className="container mx-auto px-4 max-w-4xl">
        <ScrollReveal>
          <div className="text-center mb-12">
            <span className="text-primary text-xs font-medium uppercase tracking-widest">Support</span>
            <h1 className="font-display text-4xl md:text-5xl font-bold text-foreground mt-2">Get in Touch</h1>
            <p className="text-muted-foreground mt-4 max-w-md mx-auto">
              Have a question about our products? Our team is here to help.
            </p>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {[
            { icon: Mail, label: "Email", value: "hello@nexus.tech" },
            { icon: Phone, label: "Phone", value: "+1 (555) 123-4567" },
            { icon: MapPin, label: "Location", value: "San Francisco, CA" },
          ].map(({ icon: Icon, label, value }) => (
            <ScrollReveal key={label}>
              <div className="p-6 border border-border bg-card rounded-xl text-center">
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center mx-auto mb-3">
                  <Icon className="w-5 h-5 text-primary" />
                </div>
                <p className="text-sm text-muted-foreground">{label}</p>
                <p className="font-medium text-foreground mt-1">{value}</p>
              </div>
            </ScrollReveal>
          ))}
        </div>

        {sent ? (
          <ScrollReveal className="text-center">
            <div className="p-8 border border-border bg-card rounded-xl">
              <p className="font-display text-xl font-semibold text-foreground">Message sent!</p>
              <p className="text-muted-foreground mt-2">We'll get back to you within 24 hours.</p>
            </div>
          </ScrollReveal>
        ) : (
          <ScrollReveal>
            <form onSubmit={handleSubmit} className="space-y-5 max-w-lg mx-auto">
              <div>
                <label className="block text-sm text-muted-foreground mb-2 font-medium">Name</label>
                <input
                  required
                  placeholder="Your name"
                  className="w-full px-4 py-3 bg-input border border-border rounded-xl text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-all"
                />
              </div>
              <div>
                <label className="block text-sm text-muted-foreground mb-2 font-medium">Email</label>
                <input
                  required
                  type="email"
                  placeholder="your@email.com"
                  className="w-full px-4 py-3 bg-input border border-border rounded-xl text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-all"
                />
              </div>
              <div>
                <label className="block text-sm text-muted-foreground mb-2 font-medium">Message</label>
                <textarea
                  required
                  rows={5}
                  placeholder="How can we help?"
                  className="w-full px-4 py-3 bg-input border border-border rounded-xl text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-all"
                />
              </div>
              <button
                type="submit"
                className="w-full py-3.5 bg-primary text-primary-foreground rounded-full font-medium btn-glow"
              >
                Send Message
              </button>
            </form>
          </ScrollReveal>
        )}
      </div>
    </div>
  );
}
