import axios, { CancelTokenSource } from "axios";
import { Post } from "types/Posts";

export const fetchPosts = async (
  cancelSource: CancelTokenSource
): Promise<Post[]> => {
  await new Promise((resolve) => setTimeout(resolve, 5000));
  const response = await axios.get<Post[]>(
    "https://jsonplaceholder.typicode.com/posts",
    {
      cancelToken: cancelSource.token,
      timeout: 6000,
    }
  );

  return response.data;
};
