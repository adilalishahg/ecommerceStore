import Link from "next/link";
import { Container } from "@/components/ui/container";

export default function NotFound() {
  return (
    <section className="section-space">
      <Container className="blog-detail">
        <h1>Page not found</h1>
        <p>The page you are looking for does not exist.</p>
        <Link href="/" className="btn-dark">
          Back to home
        </Link>
      </Container>
    </section>
  );
}
