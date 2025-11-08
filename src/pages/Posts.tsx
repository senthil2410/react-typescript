import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchPostsRequest, fetchPostsCancel } from "../slice/postSlice";
import { AppDispatch, RootState } from "store/store";
import Button from "@components/Button";

const Posts = () => {
  const dispatch = useDispatch<AppDispatch>();
  const { posts, loading, error, cancelled, timeout } = useSelector(
    (state: RootState) => state.post
  );

  useEffect(() => {
    dispatch(fetchPostsRequest());
  }, [dispatch]);

  const handleCancel = () => {
    dispatch(fetchPostsCancel());
  };

  return (
    <div>
      <h1>Posts</h1>

      {loading && <p>Loading posts</p>}
      {timeout && <p>Request timed out</p>}
      {cancelled && <p>Request cancelled</p>}
      {error && <p style={{ color: "red" }}>{error}</p>}

      <Button onClick={() => handleCancel()} label="Cancel" />

      <ul>
        {posts.map((post) => (
          <li key={post.id}>
            <h4>{post.title}</h4>
            <p>{post.body}</p>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Posts;
