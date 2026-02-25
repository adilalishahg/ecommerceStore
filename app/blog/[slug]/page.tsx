import { notFound } from "next/navigation";
import { Container } from "@/components/ui/container";
import { getPosts } from "@/lib/store";

type BlogPostPageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  const posts = await getPosts();
  return posts.map((post) => ({ slug: post.slug }));
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = await params;
  const posts = await getPosts();
  const post = posts.find((entry) => entry.slug === slug);

  if (!post) {
    notFound();
  }

  return (
    <section className="section-space">
      <Container className="blog-detail">
        <h1>{post.title}</h1>
        <p>{post.publishedAt}</p>
        <p>{post.excerpt}</p>
        <p>
          This is a starter content block. You can connect a CMS or markdown source for fully dynamic blogs.
        </p>
      </Container>
    </section>
  );
}
