import prisma from '@/lib/prisma';
import BlogClient from './SingleBlog';



const Blogslug = async ({ params }: { params: { slug: string } }) => {
  const posts = await prisma.post.findMany({
    where: { slug: params.slug },
    include: { author: true },
  });

  const post = posts[0];

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-50 p-4 sm:p-12 font-sans">
      <BlogClient post={post}  />
    </div>
  );
};

export default Blogslug;