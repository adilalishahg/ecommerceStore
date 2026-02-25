import Image from "next/image";
import { createProductAction, deleteProductAction, updateProductStockAction } from "@/app/actions";
import { ProductCreateForm } from "@/components/admin/product-create-form";
import { ProductStockForm } from "@/components/admin/product-stock-form";
import { getProducts } from "@/lib/store";
import { currency } from "@/lib/utils";

export default async function AdminProductsPage() {
  const products = await getProducts();

  const sample =
    products[0] ??
    {
      id: "sample",
      slug: "sample",
      name: "Sample",
      description: "Sample",
      category: "chair",
      brand: "brothers",
      colors: ["black"],
      material: "wood",
      sizes: ["M"],
      price: 100,
      rating: 4,
      ratingCount: 0,
      stock: 0,
      image: "https://images.unsplash.com/photo-1519947486511-46149fa0a254?auto=format&fit=crop&w=900&q=80",
      gallery: [
        "https://images.unsplash.com/photo-1519947486511-46149fa0a254?auto=format&fit=crop&w=900&q=80"
      ]
    };

  const categories = Array.from(new Set(products.map((entry) => entry.category)));
  const brands = Array.from(new Set(products.map((entry) => entry.brand)));
  const materials = Array.from(new Set(products.map((entry) => entry.material)));

  return (
    <div className="admin-content">
      <h1>Manage Products</h1>

      <ProductCreateForm
        action={createProductAction}
        categories={categories.length > 0 ? categories : [sample.category]}
        brands={brands.length > 0 ? brands : [sample.brand]}
        materials={materials.length > 0 ? materials : [sample.material]}
        sample={sample}
      />

      <div className="admin-table-wrap">
        <table className="admin-table">
          <thead>
            <tr>
              <th>Item</th>
              <th>Price</th>
              <th>Stock</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {products.map((product) => (
              <tr key={product.id}>
                <td>
                  <div className="admin-item-cell">
                    <Image src={product.image} alt={product.name} width={54} height={54} />
                    <div>
                      <strong>{product.name}</strong>
                      <small>{product.slug}</small>
                    </div>
                  </div>
                </td>
                <td>{currency(product.price)}</td>
                <td>
                  <ProductStockForm
                    action={updateProductStockAction}
                    productId={product.id}
                    stock={product.stock}
                  />
                </td>
                <td>
                  <form action={deleteProductAction}>
                    <input type="hidden" name="productId" value={product.id} />
                    <button type="submit" className="danger-btn">
                      Delete
                    </button>
                  </form>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
