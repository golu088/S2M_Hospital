import BlogDetailSegment from "@/components/blog/blog_detail_segment";
import blogsData from "@/public/content/blogs.json";

export async function generateStaticParams() {
  return blogsData.map((b) => ({
    id: b.id,
  }));
}

export default async function SingleBlogPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  return <BlogDetailSegment id={id} />;
}
