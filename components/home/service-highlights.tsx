import { Headphones, RefreshCcw, ShieldCheck, Truck } from "lucide-react";
import { Container } from "@/components/ui/container";

const highlights = [
  {
    icon: Truck,
    title: "Free Shipping",
    text: "Free shipping on all UK orders"
  },
  {
    icon: RefreshCcw,
    title: "Free Exchange",
    text: "30 day return on all items"
  },
  {
    icon: Headphones,
    title: "Premium Support",
    text: "Support online 24 hours a day"
  },
  {
    icon: ShieldCheck,
    title: "Black Friday",
    text: "Shipping discount on every friday"
  }
];

export function ServiceHighlights() {
  return (
    <section className="service-strip">
      <Container className="service-grid">
        {highlights.map((item) => (
          <article key={item.title} className="service-item">
            <item.icon size={28} />
            <div>
              <h4>{item.title}</h4>
              <p>{item.text}</p>
            </div>
          </article>
        ))}
      </Container>
    </section>
  );
}
