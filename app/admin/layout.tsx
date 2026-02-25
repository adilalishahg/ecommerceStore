import Link from "next/link";
import { Container } from "@/components/ui/container";

export default function AdminLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <section className="admin-shell">
      <Container className="admin-shell-grid">
        <aside className="admin-sidebar">
          <h2>Admin panel</h2>
          <nav>
            <Link href="/admin/products">Products</Link>
            <Link href="/admin/orders">Orders</Link>
            <Link href="/shop">View Store</Link>
          </nav>
        </aside>

        <div>{children}</div>
      </Container>
    </section>
  );
}
