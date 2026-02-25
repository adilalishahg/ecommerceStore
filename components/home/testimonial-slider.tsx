"use client";

import Image from "next/image";
import useEmblaCarousel from "embla-carousel-react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useCallback } from "react";
import type { Testimonial } from "@/types";

type TestimonialSliderProps = {
  testimonials: Testimonial[];
};

export function TestimonialSlider({ testimonials }: TestimonialSliderProps) {
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true });

  const prev = useCallback(() => emblaApi?.scrollPrev(), [emblaApi]);
  const next = useCallback(() => emblaApi?.scrollNext(), [emblaApi]);

  return (
    <section className="testimonial-wrap" id="about">
      <button type="button" onClick={prev} aria-label="Previous testimonial">
        <ChevronLeft size={20} />
      </button>

      <div className="embla testimonial-embla" ref={emblaRef}>
        <div className="embla__container">
          {testimonials.map((testimonial) => (
            <article className="embla__slide testimonial-card" key={testimonial.id}>
              <Image
                src={testimonial.avatar}
                alt={testimonial.name}
                width={70}
                height={70}
                className="avatar"
              />
              <p>{testimonial.quote}</p>
              <h4>{testimonial.name}</h4>
              <small>{testimonial.role}</small>
            </article>
          ))}
        </div>
      </div>

      <button type="button" onClick={next} aria-label="Next testimonial">
        <ChevronRight size={20} />
      </button>
    </section>
  );
}
