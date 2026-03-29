import { Link } from "react-router-dom";
import { useCartContext } from "@/context/CartContext";
import type { Product } from "@/data/products";
import { ShoppingCart } from "lucide-react";

interface Props {
  product: Product;
  index: number;
}

export default function ProductCard({ product, index }: Props) {
  const { addItem } = useCartContext();

  return (
    <div
      className="product-card group relative border border-border bg-card rounded-2xl overflow-hidden"
      style={{ animationDelay: `${index * 100}ms` }}
    >
      <Link to={`/products/${product.id}`} className="block">
        <div className="relative overflow-hidden aspect-square">
          <img
            src={product.image}
            alt={product.name}
            loading="lazy"
            width={800}
            height={800}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-card via-transparent to-transparent opacity-70" />
        </div>
      </Link>

      <div className="p-5 space-y-3">
        <span className="text-xs font-medium uppercase tracking-widest text-primary">
          {product.category}
        </span>
        <h3 className="font-display text-lg font-semibold text-foreground group-hover:text-primary transition-colors">
          {product.name}
        </h3>
        <p className="text-sm text-muted-foreground line-clamp-2">
          {product.description}
        </p>
        <div className="flex items-center justify-between pt-2">
          <span className="font-display text-xl font-bold text-foreground">
            ${product.price.toLocaleString()}
          </span>
          <button
            onClick={(e) => {
              e.preventDefault();
              addItem({
                id: product.id,
                name: product.name,
                price: product.price,
                image: product.image,
              });
            }}
            className="flex items-center gap-2 px-4 py-2 bg-primary/10 border border-primary/20 rounded-full text-primary text-sm font-medium transition-all hover:bg-primary hover:text-primary-foreground"
          >
            <ShoppingCart className="w-4 h-4" />
            Add
          </button>
        </div>
      </div>
    </div>
  );
}
