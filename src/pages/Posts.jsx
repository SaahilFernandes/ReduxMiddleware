import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchPosts, addPost, editPost, deletePost } from "../redux/actions/postActions";
import { logout } from "../redux/actions/authActions";

function Posts() {
  const dispatch = useDispatch();
  const { posts, loading, error } = useSelector((state) => state.posts);
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");

  useEffect(() => {
    dispatch(fetchPosts());
  }, [dispatch]);

  const handleAdd = () => {
    const newPost = { id: Date.now(), title, body };
    dispatch(addPost(newPost));
    setTitle("");
    setBody("");
  };

  return (
    <div>
      <h2>Posts</h2>
      <button onClick={() => dispatch(logout())}>Logout</button>
      {loading && <p>Loading...</p>}
      {error && <p style={{color:"red"}}>{error}</p>}
      
      <ul>
        {posts.map((post) => (
          <li key={post.id}>
            <b>{post.title}</b> - {post.body}
            <button onClick={() => dispatch(editPost({ ...post, title: post.title + " (edited)" }))}>Edit</button>
            <button onClick={() => dispatch(deletePost(post.id))}>Delete</button>
          </li>
        ))}
      </ul>

      <h3>Add New Post</h3>
      <input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Title" />
      <input value={body} onChange={(e) => setBody(e.target.value)} placeholder="Body" />
      <button onClick={handleAdd}>Add</button>
    </div>
  );
}

export default Posts;
