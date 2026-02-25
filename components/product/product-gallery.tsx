"use client";

import Image from "next/image";
import { useState } from "react";

type ProductGalleryProps = {
  images: string[];
  title: string;
};

export function ProductGallery({ images, title }: ProductGalleryProps) {
  const [active, setActive] = useState(images[0]);

  return (
    <div className="product-gallery">
      <div className="product-gallery-main">
        <Image src={active} alt={title} width={640} height={640} priority sizes="(max-width: 1024px) 100vw, 50vw" />
      </div>

      <div className="product-gallery-thumbs">
        {images.map((image) => (
          <button
            key={image}
            type="button"
            className={image === active ? "is-active" : ""}
            onClick={() => setActive(image)}
            aria-label="Select product image"
          >
            <Image src={image} alt={title} width={120} height={120} sizes="120px" />
          </button>
        ))}
      </div>
    </div>
  );
}
