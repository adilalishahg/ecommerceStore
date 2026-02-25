import { BlogSection } from "@/components/home/blog-section";
import { HeroSlider } from "@/components/home/hero-slider";
import { PromoBanners } from "@/components/home/promo-banners";
import { ServiceHighlights } from "@/components/home/service-highlights";
import { TestimonialSlider } from "@/components/home/testimonial-slider";
import { Container } from "@/components/ui/container";
import { ProductGrid } from "@/components/ui/product-grid";
import { SectionHeading } from "@/components/ui/section-heading";
import { getNewArrivals, getPosts, getTestimonials } from "@/lib/store";

export default async function HomePage() {
  const [newArrivals, posts, testimonials] = await Promise.all([
    getNewArrivals(8),
    getPosts(),
    getTestimonials()
  ]);

  return (
    <>
      <HeroSlider />
      <PromoBanners />

      <section className="section-space">
        <Container>
          <SectionHeading overline="Our products" title="New arrivals" />
          <ProductGrid products={newArrivals} />
        </Container>
      </section>

      <TestimonialSlider testimonials={testimonials} />
      <BlogSection posts={posts} />
      <ServiceHighlights />
    </>
  );
}
