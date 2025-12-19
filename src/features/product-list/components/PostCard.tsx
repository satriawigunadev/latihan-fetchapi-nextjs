import { Post } from "../types/post";

interface PostCardProps {
  data: Post;
}

export const PostCard = ({ data }: PostCardProps) => {
  return (
    <div className="p-4 border rounded-lg shadow-sm hover:shadow-md transition">
      <h2 className="text-xl font-bold capitalize mb-2">{data.title}</h2>
      <p className="text-gray-600">{data.body}</p>
      <span className="text-xs text-blue-500 mt-4 block">
        Post ID: {data.id}
      </span>
    </div>
  );
};
