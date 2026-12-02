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

function CategoryForm({ setAlert }) {
  const [cate, setCate] = useState("");
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(false);

  // Fetch categories
  const fetchCategories = async () => {
    try {
      const res = await fetch(`${process.env.NEXT_PUBLIC_API}/category`);
      const data = await res.json();
      setCategories(data);
    } catch (error) {
      // fail silently
    }
  };

  useEffect(() => {
    fetchCategories();
  }, []);

  // Add category with duplicate check
  const catHandle = async (e) => {
    e.preventDefault();
    if (!cate.trim()) return;

    // 🔒 Check for duplicate
    const exists = categories.some(
      (c) => c.name.toLowerCase() === cate.trim().toLowerCase()
    );
    if (exists) {
      setAlert({
        show: true,
        message: "Category already exists!",
        type: "error",
      });
      return;
    }

    setLoading(true);
    try {
      const res = await fetch(`${process.env.NEXT_PUBLIC_API}/category`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: cate.trim() }),
      });

      const data = await res.json();

      if (!res.ok) {
        setAlert({
          show: true,
          message: data.message || "Failed to add category",
          type: "error",
        });
        return;
      }

      setCate("");
      fetchCategories();

      setAlert({
        show: true,
        message: "Category added successfully!",
        type: "success",
      });
    } catch (err) {
      setAlert({
        show: true,
        message: "Failed to add category.",
        type: "error",
      });
    } finally {
      setLoading(false);
    }
  };

  // Delete category cleanly
  const handleDelete = async (id) => {
    setLoading(true);
    try {
      const res = await fetch(`${process.env.NEXT_PUBLIC_API}/category/${id}`, {
        method: "DELETE",
      });

      let data = {};
      try {
        data = await res.json(); // safe parse
      } catch (e) {}

      if (!res.ok) {
        setAlert({
          show: true,
          message: data.message || "Category not deleted",
          type: "error",
        });
        return;
      }

      setCategories((prev) => prev.filter((c) => c._id !== id));
      setAlert({
        show: true,
        message: "Category deleted successfully!",
        type: "success",
      });
    } catch (error) {
      setAlert({
        show: true,
        message: "Something went wrong",
        type: "error",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="trash-posts">
      <h2>Category Management</h2>

      {/* Form */}
      <form onSubmit={catHandle} style={{ marginBottom: "20px" }}>
        <div className="new-cate trash-post-buttons">
          <input
            type="text"
            value={cate}
            onChange={(e) => setCate(e.target.value)}
            disabled={loading}
            placeholder="Enter new category"
          />
          <button type="submit" disabled={loading}>
            Add Category
          </button>
          {loading && <Loader />}
        </div>
      </form>

      {/* List */}
      <ul className="p-0">
        {categories.length === 0 && !loading && (
          <li className="empty">No categories available</li>
        )}
        {categories.map((cat, index) => (
          <li key={cat._id} className="trash-post-item">
            <span>{index + 1}</span>
            <strong>{cat.name}</strong> - {new Date(cat.createdAt).toLocaleString()}
            <div className="trash-post-buttons">
              <button onClick={() => handleDelete(cat._id)} disabled={loading}>
                Delete
              </button>
              {loading && <Loader />}
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default CategoryForm;