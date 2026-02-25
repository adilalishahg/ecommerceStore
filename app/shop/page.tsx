import { Container } from "@/components/ui/container";
import { getProducts } from "@/lib/store";
import { ShopCatalog } from "@/components/shop/shop-catalog";

export const metadata = {
  title: "Shop | Furnish"
};

export default async function ShopPage() {
  const products = await getProducts();

  return (
    <>
      <section className="page-banner">
        <Container>
          <h1>Products</h1>
          <p>Home / Products</p>
        </Container>
      </section>

      <section className="section-space">
        <Container>
          <ShopCatalog products={products} />
        </Container>
      </section>
    </>
  );
}
