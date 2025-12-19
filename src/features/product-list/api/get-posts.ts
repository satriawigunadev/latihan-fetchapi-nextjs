import { Post } from "../types/post";

export const getPosts = async (): Promise<Post[]> => {
  const response = await fetch(
    "https://jsonplaceholder.typicode.com/posts?_limit=10"
  );

  if (!response.ok) {
    throw new Error("Gagal mengambil data posts");
  }

  return response.json();
};
