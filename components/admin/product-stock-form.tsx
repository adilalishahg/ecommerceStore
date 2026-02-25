type ProductStockFormProps = {
  action: (formData: FormData) => Promise<void>;
  productId: string;
  stock: number;
};

export function ProductStockForm({ action, productId, stock }: ProductStockFormProps) {
  return (
    <form action={action} className="inline-form">
      <input type="hidden" name="productId" value={productId} />
      <input type="number" name="stock" min="0" defaultValue={stock} />
      <button type="submit">Update</button>
    </form>
  );
}
