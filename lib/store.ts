import { randomUUID } from "node:crypto";
import { promises as fs } from "node:fs";
import path from "node:path";
import { unstable_cache, revalidateTag } from "next/cache";
import { z } from "zod";
import type { OrderStatus, Product, ProductInput, StoreData } from "@/types";

const storePath = path.join(process.cwd(), "data", "store.json");
const STORE_TAG = "store-data";

const productSchema = z.object({
  name: z.string().min(2),
  slug: z.string().min(2),
  description: z.string().min(10),
  category: z.string().min(2),
  brand: z.string().min(2),
  material: z.string().min(2),
  colors: z.array(z.string()).min(1),
  sizes: z.array(z.string()).min(1),
  price: z.number().positive(),
  compareAtPrice: z.number().positive().optional(),
  stock: z.number().int().nonnegative(),
  image: z.string().url(),
  gallery: z.array(z.string().url()).min(1),
  rating: z.number().min(0).max(5),
  ratingCount: z.number().int().nonnegative(),
  featured: z.boolean().optional(),
  newArrival: z.boolean().optional()
});

async function readStoreFile(): Promise<StoreData> {
  const raw = await fs.readFile(storePath, "utf-8");
  return JSON.parse(raw) as StoreData;
}

async function writeStoreFile(data: StoreData) {
  await fs.writeFile(storePath, JSON.stringify(data, null, 2), "utf-8");
  revalidateTag(STORE_TAG);
}

const getCachedStore = unstable_cache(readStoreFile, ["store-read"], {
  revalidate: 300,
  tags: [STORE_TAG]
});

export async function getStoreData() {
  return getCachedStore();
}

export async function getProducts() {
  const data = await getStoreData();
  return data.products;
}

export async function getNewArrivals(limit = 8) {
  const products = await getProducts();
  return products.filter((p) => p.newArrival).slice(0, limit);
}

export async function getFeaturedProducts(limit = 8) {
  const products = await getProducts();
  return products.filter((p) => p.featured).slice(0, limit);
}

export async function getProductBySlug(slug: string) {
  const products = await getProducts();
  return products.find((product) => product.slug === slug) ?? null;
}

export async function getPosts() {
  const data = await getStoreData();
  return data.posts;
}

export async function getTestimonials() {
  const data = await getStoreData();
  return data.testimonials;
}

export async function getOrders() {
  const data = await getStoreData();
  return data.orders;
}

export async function createProduct(input: ProductInput) {
  const payload = productSchema.parse(input);
  const data = await readStoreFile();

  if (data.products.some((product) => product.slug === payload.slug)) {
    throw new Error("Product slug already exists.");
  }

  const nextProduct: Product = {
    ...payload,
    id: randomUUID()
  };

  data.products.unshift(nextProduct);
  await writeStoreFile(data);
  return nextProduct;
}

export async function updateProductStock(productId: string, stock: number) {
  const data = await readStoreFile();
  const product = data.products.find((entry) => entry.id === productId);

  if (!product) {
    throw new Error("Product not found.");
  }

  product.stock = stock;
  await writeStoreFile(data);
}

export async function deleteProduct(productId: string) {
  const data = await readStoreFile();
  data.products = data.products.filter((entry) => entry.id !== productId);
  await writeStoreFile(data);
}

export async function updateOrderStatus(orderId: string, status: OrderStatus) {
  const data = await readStoreFile();
  const order = data.orders.find((entry) => entry.id === orderId);

  if (!order) {
    throw new Error("Order not found.");
  }

  order.status = status;
  await writeStoreFile(data);
}
