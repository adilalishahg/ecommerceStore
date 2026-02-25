import { updateOrderStatusAction } from "@/app/actions";
import { OrderStatusForm } from "@/components/admin/order-status-form";
import { getOrders } from "@/lib/store";
import { currency } from "@/lib/utils";

export default async function AdminOrdersPage() {
  const orders = await getOrders();

  return (
    <div className="admin-content">
      <h1>Manage Orders</h1>

      <div className="admin-table-wrap">
        <table className="admin-table">
          <thead>
            <tr>
              <th>Order</th>
              <th>Customer</th>
              <th>Total</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {orders.map((order) => (
              <tr key={order.id}>
                <td>
                  <strong>{order.id}</strong>
                  <small>{new Date(order.createdAt).toLocaleDateString()}</small>
                </td>
                <td>
                  <strong>{order.customerName}</strong>
                  <small>{order.customerEmail}</small>
                </td>
                <td>{currency(order.total)}</td>
                <td>
                  <OrderStatusForm
                    action={updateOrderStatusAction}
                    orderId={order.id}
                    currentStatus={order.status}
                  />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
