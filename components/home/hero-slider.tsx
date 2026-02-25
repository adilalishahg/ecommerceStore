"use client";

import Image from "next/image";
import Link from "next/link";
import useEmblaCarousel from "embla-carousel-react";
import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useCallback } from "react";
import { Container } from "@/components/ui/container";

const slides = [
  {
    id: "s1",
    image:
      "https://images.unsplash.com/photo-1538688423619-a81d3f23454b?auto=format&fit=crop&w=1400&q=80",
    subtitle: "Welcome to our",
    title: "Furniture Gallery",
    text: "There are many variations of passages of Lorem Ipsum available, but the majority have suffered alteration.",
    cta: "Buy now"
  },
  {
    id: "s2",
    image:
      "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=1400&q=80",
    subtitle: "Explore premium",
    title: "Sofa Collections",
    text: "Built with modern silhouettes and long-life materials for daily home living.",
    cta: "Shop sofas"
  },
  {
    id: "s3",
    image:
      "https://images.unsplash.com/photo-1501045661006-fcebe0257c3f?auto=format&fit=crop&w=1400&q=80",
    subtitle: "Designed for",
    title: "Bright Interiors",
    text: "Mix of accessories and accent lighting curated to keep your rooms warm and stylish.",
    cta: "Discover"
  }
];

export function HeroSlider() {
  const [emblaRef, emblaApi] = useEmblaCarousel({
    loop: true,
    duration: 24
  });

  const scrollPrev = useCallback(() => emblaApi?.scrollPrev(), [emblaApi]);
  const scrollNext = useCallback(() => emblaApi?.scrollNext(), [emblaApi]);

  return (
    <section className="hero-slider" aria-label="Hero slider">
      <button type="button" className="hero-nav prev" onClick={scrollPrev} aria-label="Previous slide">
        <ChevronLeft size={24} />
      </button>

      <div className="embla" ref={emblaRef}>
        <div className="embla__container">
          {slides.map((slide) => (
            <div className="embla__slide" key={slide.id}>
              <Container className="hero-slide-layout">
                <div className="hero-image-wrap">
                  <Image
                    src={slide.image}
                    alt={slide.title}
                    width={720}
                    height={640}
                    priority={slide.id === "s1"}
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="hero-image"
                  />
                </div>

                <motion.div
                  className="hero-copy"
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5 }}
                >
                  <span>{slide.subtitle}</span>
                  <h1>{slide.title}</h1>
                  <p>{slide.text}</p>
                  <Link href="/shop" className="btn-dark">
                    {slide.cta}
                  </Link>
                </motion.div>
              </Container>
            </div>
          ))}
        </div>
      </div>

      <button type="button" className="hero-nav next" onClick={scrollNext} aria-label="Next slide">
        <ChevronRight size={24} />
      </button>
    </section>
  );
}
