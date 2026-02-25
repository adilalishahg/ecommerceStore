"use client";

import Link from "next/link";
import { Menu, Search, Settings, ShoppingCart, Sofa, X } from "lucide-react";
import { useState } from "react";
import { useCart } from "@/components/providers/cart-provider";
import { Container } from "@/components/ui/container";
import { cn } from "@/lib/utils";

const navItems = [
  { href: "/", label: "Home" },
  { href: "/shop", label: "Shop" },
  { href: "/#blog", label: "Blog" },
  { href: "/#about", label: "About us" },
  { href: "/#contact", label: "Contact" }
];

export function Header() {
  const [open, setOpen] = useState(false);
  const { itemCount } = useCart();

  return (
    <header className="site-header">
      <Container className="header-inner">
        <Link href="/" className="brand" aria-label="Furnish home">
          <Sofa size={24} />
          <span>Furnish</span>
        </Link>

        <button
          type="button"
          className="mobile-menu-toggle"
          onClick={() => setOpen((current) => !current)}
          aria-label="Toggle menu"
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>

        <nav className={cn("main-nav", open && "is-open")}> 
          {navItems.map((item) => (
            <Link key={item.href} href={item.href} onClick={() => setOpen(false)}>
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="header-actions">
          <button type="button" aria-label="Search">
            <Search size={16} />
          </button>
          <button type="button" aria-label="Settings">
            <Settings size={16} />
          </button>
          <button type="button" className="currency-btn" aria-label="Currency">
            USD
          </button>
          <Link href="/cart" className="cart-btn" aria-label="Cart">
            <ShoppingCart size={16} />
            <span>{itemCount}</span>
          </Link>
        </div>
      </Container>
    </header>
  );
}
