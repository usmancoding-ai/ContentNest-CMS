"use client";
import React, { useEffect, useState } from "react";
import PageLoader from "./PageLoader";
import "./UI.css";

function TrashPosts({ setAlert }) {
  const [posts, setPosts] = useState([]);
  const [loader, setLoader] = useState(false);
  const [loading, setLoading] = useState(true);

  const fetchTrash = async () => {
    setLoader(true);
    try {
      const res = await fetch(`${process.env.NEXT_PUBLIC_API}/posts/trash`);
      if (!res.ok) throw new Error("Failed to fetch trash posts");
      const data = await res.json();
      setPosts(data);
    } catch (err) {
      setPosts([]);
      setAlert({ show: true, message: "Failed to load trash posts", type: "error" });
    } finally {
      setLoader(false);
      setLoading(false); // ✅ FIX
    }
  };

  useEffect(() => {
    fetchTrash();
  }, []);

  const handleUndo = async (id) => {
    setLoader(true);
    try {
      const res = await fetch(`${process.env.NEXT_PUBLIC_API}/posts/${id}/restore`, { method: "PUT" });
      if (!res.ok) throw new Error("Failed to restore post");
      setAlert({ show: true, message: "Post restored successfully!", type: "success" });
      fetchTrash();
    } catch (err) {
      setAlert({ show: true, message: "Failed to restore post", type: "error" });
    } finally {
      setLoader(false);
    }
  };

  const handlePermanentDelete = async (id) => {
    setLoader(true);
    try {
      const res = await fetch(`${process.env.NEXT_PUBLIC_API}/posts/${id}/permanent`, { method: "DELETE" });
      if (!res.ok) throw new Error("Failed to delete post");
      setAlert({ show: true, message: "Post permanently deleted!", type: "success" });
      fetchTrash();
    } catch (err) {
      setAlert({ show: true, message: "Failed to delete post", type: "error" });
    } finally {
      setLoader(false);
    }
  };

  if (loading) return <PageLoader />;

  return (
    <div>
      <h2>Trash Posts</h2>
      <ul className="p-0">
        {posts.length === 0 && !loader && <li>No trashed posts</li>}

        {posts.map((post) => (
          <li key={post._id} className="trash-post-item">
            <strong>{post.title}</strong>

            <div className="trash-post-buttons">
              <button onClick={() => handleUndo(post._id)} disabled={loader}>
                Undo
              </button>

              <button onClick={() => handlePermanentDelete(post._id)} disabled={loader}>
                Delete Permanently
              </button>

              {loader && (
                <span className="trash-post-loader">
                  <div className="loader"></div>
                </span>
              )}
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default TrashPosts;