import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import type { BlogPost } from "@/types";

type BlogSectionProps = {
  posts: BlogPost[];
};

export function BlogSection({ posts }: BlogSectionProps) {
  return (
    <section className="blog-section" id="blog">
      <Container>
        <SectionHeading overline="Latest from" title="Our blog" />

        <div className="blog-grid">
          {posts.map((post) => (
            <article key={post.id} className="blog-card">
              <Image
                src={post.image}
                alt={post.title}
                width={390}
                height={220}
                sizes="(max-width: 768px) 100vw, 33vw"
              />
              <small>{post.publishedAt}</small>
              <h3>{post.title}</h3>
              <p>{post.excerpt}</p>
              <Link href={`/blog/${post.slug}`}>Read more</Link>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
