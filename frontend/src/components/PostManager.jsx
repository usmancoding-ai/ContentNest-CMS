
"use client";
import React, { useState, useEffect } from "react";
import PostList from "./PostList";
import PostEditUpdate from "./PostEditUpdata";

function PostManager({ setAlert }) {
  const [postlist, setPostlist] = useState([]);
  const [editPost, setEditPost] = useState(null);
  const [categories, setCategories] = useState([]);
  const [tagsList, setTagsList] = useState([]);

  // Fetch all posts
  const fetchData = async () => {
    try {
      // const res = await fetch(`${process.env.NEXT_PUBLIC_API}/posts`);
      const res = await fetch(`${process.env.NEXT_PUBLIC_API}/posts/dashboard-list`);

      if (!res.ok) {
        setPostlist([]);
        setAlert?.({ show: true, message: "Failed to fetch posts", type: "error" });
        return;
      }

      const data = await res.json();
      if (Array.isArray(data)) {
        setPostlist(data);
      } else {
        setPostlist([]);
      }
    } catch {
      setPostlist([]);
      setAlert?.({ show: true, message: "Failed to fetch posts", type: "error" });
    }
  };

  // Fetch categories
  const fetchCategories = async () => {
    try {
      const res = await fetch(`${process.env.NEXT_PUBLIC_API}/category`);

      if (!res.ok) {
        setCategories([]);
        setAlert?.({ show: true, message: "Failed to fetch categories", type: "error" });
        return;
      }

      const data = await res.json();
      if (Array.isArray(data)) {
        setCategories(data);
      } else {
        setCategories([]);
      }
    } catch {
      setCategories([]);
      setAlert?.({ show: true, message: "Failed to fetch categories", type: "error" });
    }
  };

  // Fetch tags
  const fetchTags = async () => {
    try {
      const res = await fetch(`${process.env.NEXT_PUBLIC_API}/tags`);

      if (!res.ok) {
        setTagsList([]);
        setAlert?.({ show: true, message: "Failed to fetch tags", type: "error" });
        return;
      }

      const data = await res.json();
      if (Array.isArray(data)) {
        setTagsList(data);
      } else {
        setTagsList([]);
      }
    } catch {
      setTagsList([]);
      setAlert?.({ show: true, message: "Failed to fetch tags", type: "error" });
    }
  };

  useEffect(() => {
    fetchData();
    fetchCategories();
    fetchTags();
  }, []);

  return (
    <div>
      {editPost ? (
        <PostEditUpdate
          editPost={editPost}
          setEditPost={setEditPost}
          fetchData={fetchData}
          categories={categories}
          tagsList={tagsList}
          setAlert={setAlert}
        />
      ) : (
        <PostList
          postlist={postlist}
          setPostlist={setPostlist}
          setEditPost={setEditPost}
          fetchData={fetchData}
          setAlert={setAlert}
        />
      )}
    </div>
  );
}

export default PostManager;
