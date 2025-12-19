import { getPosts } from "../api/get-posts";
import { PostCard } from "./PostCard";

export const PostSection = async () => {
  // Langsung fetch di tingkat komponen (Server Component)
  const posts = await getPosts();

  return (
    <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 p-6">
      {posts.map((post) => (
        <PostCard key={post.id} data={post} />
      ))}
    </section>
  );
};
