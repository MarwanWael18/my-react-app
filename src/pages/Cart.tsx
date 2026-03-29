import { useCartContext } from "@/context/CartContext";
import { Link } from "react-router-dom";
import { Trash2, Plus, Minus, ShoppingCart } from "lucide-react";

export default function Cart() {
  const { items, removeItem, updateQuantity, total, clearCart } = useCartContext();

  if (items.length === 0) {
    return (
      <div className="min-h-screen pt-24 flex flex-col items-center justify-center gap-6">
        <div className="w-20 h-20 rounded-full bg-muted flex items-center justify-center">
          <ShoppingCart className="w-8 h-8 text-muted-foreground" />
        </div>
        <h1 className="font-display text-2xl font-semibold text-foreground">Your cart is empty</h1>
        <p className="text-muted-foreground">Browse our collection and find something you love.</p>
        <Link
          to="/products"
          className="px-6 py-3 bg-primary text-primary-foreground rounded-full text-sm font-medium btn-glow"
        >
          Browse Products
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-24 pb-16">
      <div className="container mx-auto px-4 max-w-3xl">
        <h1 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-8">
          Shopping Cart
        </h1>

        <div className="space-y-4">
          {items.map((item) => (
            <div
              key={item.id}
              className="flex items-center gap-4 p-4 border border-border bg-card rounded-xl transition-all hover:border-primary/20"
            >
              <img
                src={item.image}
                alt={item.name}
                className="w-20 h-20 object-cover rounded-lg"
                loading="lazy"
              />
              <div className="flex-1 min-w-0">
                <h3 className="font-display font-semibold text-foreground truncate">{item.name}</h3>
                <p className="text-primary font-medium">${item.price.toLocaleString()}</p>
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => updateQuantity(item.id, item.quantity - 1)}
                  className="w-8 h-8 flex items-center justify-center border border-border rounded-lg text-muted-foreground hover:border-primary/30 hover:text-primary transition-colors"
                >
                  <Minus className="w-3 h-3" />
                </button>
                <span className="w-8 text-center text-sm font-medium text-foreground">{item.quantity}</span>
                <button
                  onClick={() => updateQuantity(item.id, item.quantity + 1)}
                  className="w-8 h-8 flex items-center justify-center border border-border rounded-lg text-muted-foreground hover:border-primary/30 hover:text-primary transition-colors"
                >
                  <Plus className="w-3 h-3" />
                </button>
              </div>
              <button
                onClick={() => removeItem(item.id)}
                className="text-muted-foreground hover:text-destructive transition-colors"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>

        <div className="mt-8 p-6 border border-border bg-card rounded-xl space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-muted-foreground text-sm">Total</span>
            <span className="font-display text-2xl font-bold text-foreground">${total.toLocaleString()}</span>
          </div>
          <div className="flex gap-4">
            <button
              onClick={clearCart}
              className="flex-1 py-3 border border-border rounded-full text-muted-foreground text-sm font-medium hover:border-destructive/30 hover:text-destructive transition-all"
            >
              Clear Cart
            </button>
            <Link
              to="/checkout"
              className="flex-1 py-3 bg-primary text-primary-foreground rounded-full text-sm font-medium text-center btn-glow"
            >
              Checkout
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
