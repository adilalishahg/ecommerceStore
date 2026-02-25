import type { Product } from "@/types";

type ProductCreateFormProps = {
  action: (formData: FormData) => Promise<void>;
  categories: string[];
  brands: string[];
  materials: string[];
  sample: Product;
};

export function ProductCreateForm({ action, categories, brands, materials, sample }: ProductCreateFormProps) {
  return (
    <form action={action} className="admin-form">
      <h3>Add Product</h3>

      <label>
        Name
        <input type="text" name="name" required />
      </label>

      <label>
        Slug
        <input type="text" name="slug" placeholder="new-product-slug" required />
      </label>

      <label>
        Description
        <textarea name="description" required rows={4} />
      </label>

      <div className="admin-form-grid">
        <label>
          Category
          <select name="category" defaultValue={sample.category}>
            {categories.map((entry) => (
              <option key={entry} value={entry}>
                {entry}
              </option>
            ))}
          </select>
        </label>

        <label>
          Brand
          <select name="brand" defaultValue={sample.brand}>
            {brands.map((entry) => (
              <option key={entry} value={entry}>
                {entry}
              </option>
            ))}
          </select>
        </label>

        <label>
          Material
          <select name="material" defaultValue={sample.material}>
            {materials.map((entry) => (
              <option key={entry} value={entry}>
                {entry}
              </option>
            ))}
          </select>
        </label>

        <label>
          Price
          <input type="number" name="price" min="1" step="0.01" required />
        </label>

        <label>
          Compare Price
          <input type="number" name="compareAtPrice" min="1" step="0.01" />
        </label>

        <label>
          Stock
          <input type="number" name="stock" min="0" step="1" defaultValue="0" required />
        </label>
      </div>

      <label>
        Main Image URL
        <input type="url" name="image" required />
      </label>

      <label>
        Gallery URLs (comma separated)
        <input type="text" name="gallery" required />
      </label>

      <label>
        Colors (comma separated)
        <input type="text" name="colors" defaultValue="black,white" required />
      </label>

      <label>
        Sizes (comma separated)
        <input type="text" name="sizes" defaultValue="M,L" required />
      </label>

      <div className="admin-form-grid">
        <label>
          Rating
          <input type="number" name="rating" min="0" max="5" step="0.1" defaultValue="4" required />
        </label>

        <label>
          Rating count
          <input type="number" name="ratingCount" min="0" step="1" defaultValue="0" required />
        </label>
      </div>

      <div className="checkbox-row">
        <label>
          <input type="checkbox" name="featured" /> Featured
        </label>
        <label>
          <input type="checkbox" name="newArrival" /> New arrival
        </label>
      </div>

      <button type="submit" className="btn-primary">Create Product</button>
    </form>
  );
}
