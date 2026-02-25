type OrderStatusFormProps = {
  action: (formData: FormData) => Promise<void>;
  orderId: string;
  currentStatus: string;
};

const statuses = ["pending", "processing", "shipped", "delivered"];

export function OrderStatusForm({ action, orderId, currentStatus }: OrderStatusFormProps) {
  return (
    <form action={action} className="inline-form">
      <input type="hidden" name="orderId" value={orderId} />
      <select name="status" defaultValue={currentStatus}>
        {statuses.map((status) => (
          <option key={status} value={status}>
            {status}
          </option>
        ))}
      </select>
      <button type="submit">Save</button>
    </form>
  );
}
