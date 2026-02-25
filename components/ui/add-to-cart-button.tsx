"use client";

import { useTransition } from "react";
import { ShoppingCart } from "lucide-react";
import { useCart } from "@/components/providers/cart-provider";
import { cn } from "@/lib/utils";

type AddToCartButtonProps = {
  product: {
    id: string;
    slug: string;
    name: string;
    price: number;
    image: string;
  };
  className?: string;
};

export function AddToCartButton({ product, className }: AddToCartButtonProps) {
  const { addItem } = useCart();
  const [isPending, startTransition] = useTransition();

  return (
    <button
      type="button"
      onClick={() =>
        startTransition(() => {
          addItem(product);
        })
      }
      className={cn("btn-primary", className)}
      disabled={isPending}
    >
      <ShoppingCart size={16} />
      {isPending ? "Adding..." : "Add to cart"}
    </button>
  );
}
