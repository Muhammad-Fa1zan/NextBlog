import BlogClient from "./blogs";




export default async function BlogPage({ searchParams } : any) {
  const page =  Number(searchParams.page) || 1;
  const limit = 6;

  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL;

  const res = await fetch(`${baseUrl}/api/getBlog?page=${page}&limit=${limit}`, {
    cache: "no-store",
  });

  const data = await res.json();

  return (
    <BlogClient
      initialPosts={data.posts}
      totalPages={data.totalPages}
      initialPage={page}
    />
  );
}
