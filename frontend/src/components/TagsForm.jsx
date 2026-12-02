"use client";
import React, { useState, useEffect } from "react";

// Loader Component
function Loader() {
  return (
    <div className="trash-post-loader">
      <div className="loader"></div>
    </div>
  );
}

function TagsForm({ setAlert }) {
  const [tag, setTag] = useState("");
  const [tags, setTags] = useState([]);
  const [loading, setLoading] = useState(false);

  // Fetch tags
  const fetchTags = async () => {
    setLoading(true);
    try {
      const res = await fetch(`${process.env.NEXT_PUBLIC_API}/tags`);
      if (!res.ok) throw new Error("Failed to fetch tags");
      const data = await res.json();
      setTags(data);
    } catch (err) {
      // silent fail + alert
      setAlert({ show: true, message: "Failed to load tags", type: "error" });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTags();
  }, []);

  // Add tag with duplicate check
  const tagHandle = async (e) => {
    e.preventDefault();
    if (!tag.trim()) return;

    // 🔒 Duplicate check
    const exists = tags.some(
      (t) => t.name.toLowerCase() === tag.trim().toLowerCase()
    );
    if (exists) {
      setAlert({ show: true, message: "Tag already exists!", type: "error" });
      return;
    }

    setLoading(true);
    try {
      const res = await fetch(`${process.env.NEXT_PUBLIC_API}/tags`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: tag.trim() }),
      });

      const data = await res.json();

      if (!res.ok) {
        setAlert({
          show: true,
          message: data.error || "Failed to add tag",
          type: "error",
        });
        return;
      }

      setTag("");
      fetchTags();
      setAlert({ show: true, message: "Tag added successfully!", type: "success" });
    } catch (err) {
      setAlert({ show: true, message: "Failed to add tag", type: "error" });
    } finally {
      setLoading(false);
    }
  };

  // Delete tag cleanly
  const handleDelete = async (id) => {
    setLoading(true);
    try {
      const res = await fetch(`${process.env.NEXT_PUBLIC_API}/tags/${id}`, {
        method: "DELETE",
      });

      let data = {};
      try {
        data = await res.json();
      } catch (e) {}

      if (!res.ok) {
        setAlert({
          show: true,
          message: data.message || "Tag not deleted",
          type: "error",
        });
        return;
      }

      setTags((prev) => prev.filter((t) => t._id !== id));
      setAlert({ show: true, message: "Tag deleted successfully!", type: "success" });
    } catch (err) {
      setAlert({ show: true, message: "Something went wrong", type: "error" });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="trash-posts">
      <h2>Tag Management</h2>

      <form onSubmit={tagHandle} className="trash-post-buttons" style={{ marginBottom: "20px" }}>
        <input
          type="text"
          value={tag}
          onChange={(e) => setTag(e.target.value)}
          placeholder="Enter new tag"
          disabled={loading}
        />
        <button type="submit" disabled={loading}>Add Tag</button>
        {loading && <Loader />}
      </form>

      <ul className="p-0">
        {tags.length === 0 && !loading && <li className="empty">No tags available</li>}
        {tags.map((t, index) => (
          <li key={t._id} className="trash-post-item">
            <span>{ index + 1 }</span>
            <strong>{t.name}</strong> - {new Date(t.createdAt).toLocaleString()}
            <div className="trash-post-buttons">
              <button onClick={() => handleDelete(t._id)} disabled={loading}>Delete</button>
              {loading && <Loader />}
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default TagsForm;