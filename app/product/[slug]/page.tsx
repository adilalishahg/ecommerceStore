import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { AddToCartButton } from "@/components/ui/add-to-cart-button";
import { Container } from "@/components/ui/container";
import { ProductGallery } from "@/components/product/product-gallery";
import { ProductGrid } from "@/components/ui/product-grid";
import { getProductBySlug, getProducts } from "@/lib/store";
import { currency } from "@/lib/utils";

type ProductPageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  const products = await getProducts();
  return products.map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({ params }: ProductPageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = await getProductBySlug(slug);

  if (!product) {
    return { title: "Product not found" };
  }

  return {
    title: `${product.name} | Furnish`,
    description: product.description
  };
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { slug } = await params;
  const product = await getProductBySlug(slug);
  const all = await getProducts();

  if (!product) {
    notFound();
  }

  const related = all
    .filter((entry) => entry.category === product.category && entry.id !== product.id)
    .slice(0, 4);

  return (
    <>
      <section className="page-banner">
        <Container>
          <h1>{product.name}</h1>
          <p>Home / Product / {product.name}</p>
        </Container>
      </section>

      <section className="section-space">
        <Container className="product-detail-layout">
          <ProductGallery images={product.gallery} title={product.name} />

          <div className="product-detail-copy">
            <h2>{product.name}</h2>
            <p className="product-pricing product-detail-price">
              <strong>{currency(product.price)}</strong>
              {product.compareAtPrice ? <del>{currency(product.compareAtPrice)}</del> : null}
            </p>
            <p>{product.description}</p>

            <ul>
              <li>Brand: {product.brand}</li>
              <li>Material: {product.material}</li>
              <li>Stock: {product.stock > 0 ? `${product.stock} in stock` : "Out of stock"}</li>
              <li>Rating count: {product.ratingCount}</li>
            </ul>

            <AddToCartButton
              product={{
                id: product.id,
                slug: product.slug,
                name: product.name,
                price: product.price,
                image: product.image
              }}
            />
          </div>
        </Container>
      </section>

      {related.length > 0 ? (
        <section className="section-space border-top">
          <Container>
            <h3 className="related-title">Related products</h3>
            <ProductGrid products={related} />
          </Container>
        </section>
      ) : null}
    </>
  );
}
