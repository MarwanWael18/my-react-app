import { products } from "@/data/products";
import ProductCard from "@/components/ProductCard";
import ScrollReveal from "@/components/ScrollReveal";

export default function Products() {
  return (
    <div className="min-h-screen pt-24 pb-16">
      <div className="container mx-auto px-4">
        <ScrollReveal>
          <div className="text-center mb-16">
            <span className="text-primary text-xs font-medium uppercase tracking-widest">Collection</span>
            <h1 className="font-display text-4xl md:text-6xl font-bold text-foreground mt-2">
              Our Products
            </h1>
            <p className="text-muted-foreground max-w-md mx-auto mt-4">
              Premium hardware built for peak performance. Every product is tested and certified.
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
      </div>
    </div>
  );
}
