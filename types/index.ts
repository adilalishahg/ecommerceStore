export type Product = {
  id: string;
  slug: string;
  name: string;
  description: string;
  category: string;
  brand: string;
  colors: string[];
  material: string;
  sizes: string[];
  price: number;
  compareAtPrice?: number;
  rating: number;
  ratingCount: number;
  stock: number;
  image: string;
  gallery: string[];
  featured?: boolean;
  newArrival?: boolean;
  salePercent?: number;
};

export type OrderItem = {
  productId: string;
  title: string;
  quantity: number;
  unitPrice: number;
};

export type OrderStatus = "pending" | "processing" | "shipped" | "delivered";

export type Order = {
  id: string;
  customerName: string;
  customerEmail: string;
  createdAt: string;
  status: OrderStatus;
  total: number;
  items: OrderItem[];
};

export type BlogPost = {
  id: string;
  title: string;
  excerpt: string;
  image: string;
  publishedAt: string;
  slug: string;
};

export type Testimonial = {
  id: string;
  name: string;
  role: string;
  avatar: string;
  quote: string;
};

export type StoreData = {
  products: Product[];
  orders: Order[];
  posts: BlogPost[];
  testimonials: Testimonial[];
};

export type ProductInput = {
  name: string;
  slug: string;
  description: string;
  category: string;
  brand: string;
  material: string;
  colors: string[];
  sizes: string[];
  price: number;
  compareAtPrice?: number;
  stock: number;
  image: string;
  gallery: string[];
  rating: number;
  ratingCount: number;
  featured?: boolean;
  newArrival?: boolean;
};
