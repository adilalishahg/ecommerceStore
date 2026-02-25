import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/ui/container";

export function PromoBanners() {
  return (
    <section className="promo-section">
      <Container className="promo-grid">
        <article className="promo-card">
          <Image
            src="https://images.unsplash.com/photo-1493663284031-b7e3aaa4cab7?auto=format&fit=crop&w=700&q=80"
            alt="Sofa Collection"
            width={580}
            height={280}
            sizes="(max-width: 768px) 100vw, 50vw"
          />
          <div>
            <p>Sofa <strong>Collection</strong></p>
            <small>Starting from $705</small>
            <Link href="/shop">Shop now</Link>
          </div>
        </article>

        <article className="promo-card">
          <Image
            src="https://images.unsplash.com/photo-1519710164239-da123dc03ef4?auto=format&fit=crop&w=700&q=80"
            alt="Accessories sale"
            width={580}
            height={280}
            sizes="(max-width: 768px) 100vw, 50vw"
          />
          <div>
            <p>Sale Off <strong>Up to 50% Accessories</strong></p>
            <small>Limited seasonal drop.</small>
            <Link href="/shop">View deals</Link>
          </div>
        </article>
      </Container>
    </section>
  );
}
