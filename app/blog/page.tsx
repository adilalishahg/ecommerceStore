import Link from "next/link";
import { Container } from "@/components/ui/container";
import { getPosts } from "@/lib/store";

export default async function BlogPage() {
  const posts = await getPosts();

  return (
    <section className="section-space">
      <Container>
        <h1 className="cart-title">Blog</h1>
        <div className="blog-list">
          {posts.map((post) => (
            <article key={post.id}>
              <h3>{post.title}</h3>
              <p>{post.excerpt}</p>
              <Link href={`/blog/${post.slug}`}>Read article</Link>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
