"use client";

import { memo, useMemo, useState } from "react";
import { ProductCard } from "@/components/ui/product-card";
import type { Product } from "@/types";

const sortOptions = [
  { label: "Alphabetically, A-Z", value: "alpha" },
  { label: "Price, low to high", value: "price-asc" },
  { label: "Price, high to low", value: "price-desc" }
] as const;

type SortValue = (typeof sortOptions)[number]["value"];

type ShopCatalogProps = {
  products: Product[];
};

function ShopCatalogComponent({ products }: ShopCatalogProps) {
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [selectedMaterials, setSelectedMaterials] = useState<string[]>([]);
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 1000]);
  const [sortBy, setSortBy] = useState<SortValue>("alpha");

  const categoryCounts = useMemo(() => {
    return products.reduce<Record<string, number>>((acc, product) => {
      acc[product.category] = (acc[product.category] || 0) + 1;
      return acc;
    }, {});
  }, [products]);

  const materialCounts = useMemo(() => {
    return products.reduce<Record<string, number>>((acc, product) => {
      acc[product.material] = (acc[product.material] || 0) + 1;
      return acc;
    }, {});
  }, [products]);

  const filteredProducts = useMemo(() => {
    const next = products.filter((product) => {
      const byCategory =
        selectedCategories.length === 0 || selectedCategories.includes(product.category);
      const byMaterial =
        selectedMaterials.length === 0 || selectedMaterials.includes(product.material);
      const byPrice = product.price >= priceRange[0] && product.price <= priceRange[1];

      return byCategory && byMaterial && byPrice;
    });

    switch (sortBy) {
      case "price-asc":
        return next.sort((a, b) => a.price - b.price);
      case "price-desc":
        return next.sort((a, b) => b.price - a.price);
      default:
        return next.sort((a, b) => a.name.localeCompare(b.name));
    }
  }, [priceRange, products, selectedCategories, selectedMaterials, sortBy]);

  return (
    <section className="shop-layout">
      <aside className="shop-sidebar">
        <div className="filter-block">
          <h3>Availability</h3>
          <label>
            <input type="checkbox" /> In stock ({products.filter((p) => p.stock > 0).length})
          </label>
          <label>
            <input type="checkbox" /> Out of stock ({products.filter((p) => p.stock === 0).length})
          </label>
        </div>

        <div className="filter-block">
          <h3>Price</h3>
          <label>
            From ${priceRange[0]}
            <input
              type="range"
              min={0}
              max={1000}
              value={priceRange[0]}
              onChange={(event) =>
                setPriceRange(([_, max]) => [Number(event.target.value), max])
              }
            />
          </label>
          <label>
            To ${priceRange[1]}
            <input
              type="range"
              min={0}
              max={1000}
              value={priceRange[1]}
              onChange={(event) =>
                setPriceRange(([min]) => [min, Number(event.target.value)])
              }
            />
          </label>
        </div>

        <div className="filter-block">
          <h3>Product Type</h3>
          {Object.entries(categoryCounts).map(([category, count]) => (
            <label key={category}>
              <input
                type="checkbox"
                checked={selectedCategories.includes(category)}
                onChange={() =>
                  setSelectedCategories((current) =>
                    current.includes(category)
                      ? current.filter((entry) => entry !== category)
                      : [...current, category]
                  )
                }
              />
              {category} ({count})
            </label>
          ))}
        </div>

        <div className="filter-block">
          <h3>Material</h3>
          {Object.entries(materialCounts).map(([material, count]) => (
            <label key={material}>
              <input
                type="checkbox"
                checked={selectedMaterials.includes(material)}
                onChange={() =>
                  setSelectedMaterials((current) =>
                    current.includes(material)
                      ? current.filter((entry) => entry !== material)
                      : [...current, material]
                  )
                }
              />
              {material} ({count})
            </label>
          ))}
        </div>
      </aside>

      <div className="shop-content">
        <div className="shop-toolbar">
          <p>{filteredProducts.length} Products</p>
          <select
            value={sortBy}
            onChange={(event) => setSortBy(event.target.value as SortValue)}
            aria-label="Sort products"
          >
            {sortOptions.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </div>

        <div className="product-grid">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
}

export const ShopCatalog = memo(ShopCatalogComponent);
