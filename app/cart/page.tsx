"use client";

import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/ui/container";
import { useCart } from "@/components/providers/cart-provider";
import { currency } from "@/lib/utils";

export default function CartPage() {
  const { items, subtotal, updateQuantity, removeItem, clearCart } = useCart();

  return (
    <section className="section-space">
      <Container>
        <h1 className="cart-title">Your cart</h1>

        {items.length === 0 ? (
          <div className="empty-cart">
            <p>Your cart is empty.</p>
            <Link href="/shop" className="btn-dark">
              Continue shopping
            </Link>
          </div>
        ) : (
          <div className="cart-layout">
            <div className="cart-items">
              {items.map((item) => (
                <article key={item.id} className="cart-item">
                  <Image src={item.image} alt={item.name} width={100} height={100} />

                  <div>
                    <h3>{item.name}</h3>
                    <p>{currency(item.price)}</p>
                    <div className="cart-row">
                      <label>
                        Qty
                        <input
                          type="number"
                          min={1}
                          value={item.quantity}
                          onChange={(event) =>
                            updateQuantity(item.id, Number(event.target.value))
                          }
                        />
                      </label>
                      <button type="button" onClick={() => removeItem(item.id)}>
                        Remove
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>

            <aside className="cart-summary">
              <h3>Order Summary</h3>
              <p>
                Subtotal <strong>{currency(subtotal)}</strong>
              </p>
              <button type="button" className="btn-primary" onClick={clearCart}>
                Clear cart
              </button>
            </aside>
          </div>
        )}
      </Container>
    </section>
  );
}
