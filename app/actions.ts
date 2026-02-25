"use server";

import { revalidatePath } from "next/cache";
import { createProduct, deleteProduct, updateOrderStatus, updateProductStock } from "@/lib/store";
import { toSlug } from "@/lib/utils";
import type { OrderStatus } from "@/types";

function toStringArray(value: FormDataEntryValue | null) {
  return String(value ?? "")
    .split(",")
    .map((entry) => entry.trim())
    .filter(Boolean);
}

export async function createProductAction(formData: FormData) {
  const name = String(formData.get("name") ?? "").trim();
  const inputSlug = String(formData.get("slug") ?? "").trim();

  await createProduct({
    name,
    slug: toSlug(inputSlug || name),
    description: String(formData.get("description") ?? ""),
    category: String(formData.get("category") ?? ""),
    brand: String(formData.get("brand") ?? ""),
    material: String(formData.get("material") ?? ""),
    colors: toStringArray(formData.get("colors")),
    sizes: toStringArray(formData.get("sizes")),
    price: Number(formData.get("price") ?? 0),
    compareAtPrice: Number(formData.get("compareAtPrice") ?? 0) || undefined,
    stock: Number(formData.get("stock") ?? 0),
    image: String(formData.get("image") ?? ""),
    gallery: toStringArray(formData.get("gallery")),
    rating: Number(formData.get("rating") ?? 0),
    ratingCount: Number(formData.get("ratingCount") ?? 0),
    featured: formData.get("featured") === "on",
    newArrival: formData.get("newArrival") === "on"
  });

  revalidatePath("/");
  revalidatePath("/shop");
  revalidatePath("/admin/products");
}

export async function updateProductStockAction(formData: FormData) {
  const productId = String(formData.get("productId") ?? "");
  const stock = Number(formData.get("stock") ?? 0);

  await updateProductStock(productId, stock);
  revalidatePath("/shop");
  revalidatePath("/admin/products");
}

export async function deleteProductAction(formData: FormData) {
  const productId = String(formData.get("productId") ?? "");
  await deleteProduct(productId);
  revalidatePath("/");
  revalidatePath("/shop");
  revalidatePath("/admin/products");
}

export async function updateOrderStatusAction(formData: FormData) {
  const orderId = String(formData.get("orderId") ?? "");
  const status = String(formData.get("status") ?? "pending") as OrderStatus;

  await updateOrderStatus(orderId, status);
  revalidatePath("/admin/orders");
}
