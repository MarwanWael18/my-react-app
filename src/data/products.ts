import product1 from "@/assets/product-1.jpg";
import product2 from "@/assets/product-2.jpg";
import product3 from "@/assets/product-3.jpg";
import product4 from "@/assets/product-4.jpg";

export interface Product {
  id: string;
  name: string;
  price: number;
  description: string;
  longDescription: string;
  image: string;
  category: string;
}

export const products: Product[] = [
  {
    id: "phantom-x-pc",
    name: "Phantom X Gaming PC",
    price: 1499,
    description: "Ultimate gaming powerhouse with RTX 4090, i9 processor, and custom RGB cooling.",
    longDescription: "The Phantom X Gaming PC is engineered for those who demand the absolute best. Featuring an Intel Core i9-14900K processor, NVIDIA RTX 4090 graphics card, 64GB DDR5 RAM, and 2TB NVMe SSD. The custom liquid cooling system keeps temperatures low while the tempered glass chassis showcases the stunning RGB lighting. Every component is hand-selected and stress-tested for peak performance.",
    image: product1,
    category: "Computers",
  },
  {
    id: "ultraview-monitor",
    name: "UltraView 4K Monitor",
    price: 399,
    description: "34-inch curved 4K display with 165Hz refresh rate and HDR1000.",
    longDescription: "Immerse yourself in stunning visuals with the UltraView 4K Monitor. This 34-inch curved IPS panel delivers true-to-life colors with 100% DCI-P3 coverage and HDR1000 certification. The 165Hz refresh rate and 1ms response time make it perfect for both creative work and competitive gaming. Features USB-C 90W charging, built-in KVM switch, and an ergonomic stand with full adjustment.",
    image: product2,
    category: "Monitors",
  },
  {
    id: "neon-keyboard",
    name: "Neon RGB Mechanical Keyboard",
    price: 129,
    description: "Hot-swappable mechanical keyboard with per-key RGB and aluminum frame.",
    longDescription: "The Neon RGB Mechanical Keyboard combines premium build quality with ultimate customization. The CNC aluminum frame provides a solid, resonance-free typing experience. Hot-swappable sockets support 3-pin and 5-pin switches, letting you customize your typing feel without soldering. Per-key RGB lighting with 16.8 million colors and dynamic effects. Includes sound-dampening foam, PBT doubleshot keycaps, and detachable USB-C cable.",
    image: product3,
    category: "Peripherals",
  },
  {
    id: "rtx-pro-gpu",
    name: "RTX Pro Graphics Card",
    price: 899,
    description: "Next-gen GPU with ray tracing, DLSS 3.5, and 16GB GDDR6X memory.",
    longDescription: "Push the boundaries of visual fidelity with the RTX Pro Graphics Card. Built on the latest architecture, it delivers unprecedented ray tracing performance and AI-powered DLSS 3.5 frame generation. 16GB of GDDR6X memory handles the most demanding games and creative workloads. The triple-fan cooling design with vapor chamber technology keeps the card cool and whisper-quiet even under full load. Perfect for 4K gaming and professional 3D rendering.",
    image: product4,
    category: "Components",
  },
];
