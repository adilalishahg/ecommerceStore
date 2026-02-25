"use client";

import { memo } from "react";
import Image from "next/image";
import Link from "next/link";
import { AddToCartButton } from "@/components/ui/add-to-cart-button";
import { currency } from "@/lib/utils";
import type { Product } from "@/types";

type ProductCardProps = {
  product: Product;
};

function ProductCardComponent({ product }: ProductCardProps) {
  return (
    <article className="product-card">
      <Link href={`/product/${product.slug}`} className="product-image-wrap" aria-label={product.name}>
        <Image
          src={product.image}
          alt={product.name}
          width={420}
          height={420}
          className="product-image"
          sizes="(max-width: 768px) 100vw, 25vw"
        />
        {product.salePercent ? <span className="badge-sale">-{product.salePercent}%</span> : null}
      </Link>

      <div className="product-content">
        <Link href={`/product/${product.slug}`} className="product-name">
          {product.name}
        </Link>

        <p className="product-pricing">
          <strong>{currency(product.price)}</strong>
          {product.compareAtPrice ? <del>{currency(product.compareAtPrice)}</del> : null}
        </p>
      </div>

      <AddToCartButton
        product={{
          id: product.id,
          slug: product.slug,
          name: product.name,
          price: product.price,
          image: product.image
        }}
        className="product-cart-btn"
      />
    </article>
  );
}

export const ProductCard = memo(ProductCardComponent);
