import { useParams, Link } from "react-router-dom";
import { products } from "@/data/products";
import { useCartContext } from "@/context/CartContext";
import { ShoppingCart, ArrowLeft, Check } from "lucide-react";
import { useState } from "react";

export default function ProductDetail() {
  const { id } = useParams();
  const product = products.find((p) => p.id === id);
  const { addItem } = useCartContext();
  const [added, setAdded] = useState(false);

  if (!product) {
    return (
      <div className="min-h-screen pt-24 flex items-center justify-center">
        <p className="font-display text-2xl text-muted-foreground">Product not found</p>
      </div>
    );
  }

  const handleAdd = () => {
    addItem({ id: product.id, name: product.name, price: product.price, image: product.image });
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  };

  return (
    <div className="min-h-screen pt-24 pb-16">
      <div className="container mx-auto px-4">
        <Link
          to="/products"
          className="inline-flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors text-sm font-medium mb-8"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Products
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mt-8">
          <div className="relative group overflow-hidden rounded-2xl border border-border bg-card">
            <img
              src={product.image}
              alt={product.name}
              width={800}
              height={800}
              className="w-full aspect-square object-cover transition-transform duration-700 group-hover:scale-105"
            />
          </div>

          <div className="space-y-6 flex flex-col justify-center">
            <span className="text-xs font-medium uppercase tracking-widest text-primary">
              {product.category}
            </span>
            <h1 className="font-display text-3xl md:text-5xl font-bold text-foreground">
              {product.name}
            </h1>
            <p className="font-display text-3xl font-bold text-primary">
              ${product.price.toLocaleString()}
            </p>
            <p className="text-muted-foreground leading-relaxed">
              {product.longDescription}
            </p>
            <button
              onClick={handleAdd}
              className={`inline-flex items-center gap-3 px-8 py-4 rounded-full font-medium text-sm transition-all ${
                added
                  ? "bg-green-500/10 border border-green-500/30 text-green-400"
                  : "bg-primary text-primary-foreground btn-glow"
              }`}
            >
              {added ? <Check className="w-5 h-5" /> : <ShoppingCart className="w-5 h-5" />}
              {added ? "Added to Cart!" : "Add to Cart"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
