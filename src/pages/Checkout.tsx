import { useState } from "react";
import { useCartContext } from "@/context/CartContext";
import { useNavigate } from "react-router-dom";
import { Check } from "lucide-react";

export default function Checkout() {
  const { items, total, clearCart } = useCartContext();
  const navigate = useNavigate();
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const newErrors: Record<string, string> = {};

    if (!form.get("name")) newErrors.name = "Please enter your name";
    if (!form.get("email")) newErrors.email = "Please enter your email";
    if (!form.get("address")) newErrors.address = "Please enter your address";

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setSubmitted(true);
    clearCart();
    setTimeout(() => navigate("/"), 3000);
  };

  if (submitted) {
    return (
      <div className="min-h-screen pt-24 flex flex-col items-center justify-center gap-6">
        <div className="w-16 h-16 rounded-full bg-green-500/10 border border-green-500/20 flex items-center justify-center">
          <Check className="w-8 h-8 text-green-400" />
        </div>
        <h1 className="font-display text-3xl font-bold text-foreground">Order Confirmed!</h1>
        <p className="text-muted-foreground">Thank you for your purchase. Redirecting you home...</p>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="min-h-screen pt-24 flex flex-col items-center justify-center">
        <p className="font-display text-xl text-muted-foreground">Nothing to checkout</p>
      </div>
    );
  }

  const inputClass = (field: string) =>
    `w-full px-4 py-3 bg-input border rounded-xl text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-all ${
      errors[field] ? "border-destructive" : "border-border"
    }`;

  return (
    <div className="min-h-screen pt-24 pb-16">
      <div className="container mx-auto px-4 max-w-lg">
        <h1 className="font-display text-3xl font-bold text-foreground mb-2">Checkout</h1>
        <p className="text-muted-foreground mb-8">Complete your order details below.</p>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block text-sm text-muted-foreground mb-2 font-medium">Full Name</label>
            <input name="name" placeholder="John Doe" className={inputClass("name")} />
            {errors.name && <p className="text-destructive text-sm mt-1">{errors.name}</p>}
          </div>
          <div>
            <label className="block text-sm text-muted-foreground mb-2 font-medium">Email</label>
            <input name="email" type="email" placeholder="john@example.com" className={inputClass("email")} />
            {errors.email && <p className="text-destructive text-sm mt-1">{errors.email}</p>}
          </div>
          <div>
            <label className="block text-sm text-muted-foreground mb-2 font-medium">Shipping Address</label>
            <textarea name="address" placeholder="Your full address" rows={3} className={inputClass("address")} />
            {errors.address && <p className="text-destructive text-sm mt-1">{errors.address}</p>}
          </div>

          <div className="p-4 border border-border bg-card rounded-xl">
            <div className="flex justify-between">
              <span className="text-muted-foreground text-sm">{items.length} item(s)</span>
              <span className="font-display text-xl font-bold text-foreground">${total.toLocaleString()}</span>
            </div>
          </div>

          <button
            type="submit"
            className="w-full py-4 bg-primary text-primary-foreground rounded-full font-medium btn-glow"
          >
            Place Order
          </button>
        </form>
      </div>
    </div>
  );
}
