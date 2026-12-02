"use client";
// frontend/components/PostViewer.jsx
import React, { useEffect, useState } from "react";

function PostViewer() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPosts = async () => {
      try {
        const res = await fetch(`${process.env.NEXT_PUBLIC_API}/posts`);
        if (!res.ok) throw new Error("Failed to fetch posts");
        const data = await res.json();
        setPosts(data);
      } catch {
        
      } finally {
        setLoading(false);
      }
    };
    fetchPosts();
  }, []);

  if (loading) return <p>Loading posts...</p>;
  if (!posts.length) return <p>No posts available</p>;

  return (
    <div style={{ padding: "20px" }}>
      <h2>Posts</h2>
      {posts.map((post) => (
        <div
          key={post._id}
          style={{
            border: "1px solid #ccc",
            borderRadius: "8px",
            padding: "15px",
            marginBottom: "15px",
          }}
        >
          <h3>{post.title}</h3>
          <p>
            <strong>Category:</strong> {post.category}
          </p>
          <p>
            <strong>Tags:</strong> {post.tags}
          </p>
          <div dangerouslySetInnerHTML={{ __html: post.details }} />
          {post.image && (
            <img
              src={post.image}
              alt={post.title}
              style={{ width: "150px", height: "auto", marginTop: "10px", borderRadius: "6px" }}
            />
          )}
        </div>
      ))}
    </div>
  );
}

export default PostViewer;