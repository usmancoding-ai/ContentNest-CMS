
"use client";
import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";

function Sidebar({ onSelect }) {
  const router = useRouter();

  const menuItems = [
    { name: "Add Post", key: "add-post" },
    { name: "Add Category", key: "add-category" },
    { name: "Add Tag", key: "add-tag" },
    { name: "Post List", key: "post-list" },
    { name: "Media Sidebar", key: "media-sidebar" },
    { name: "Trash", key: "trash-posts" },
    { name: "Contact Entries", key: "contact-entries" },
  ];

  const [active, setActive] = useState(menuItems[0].key);

  useEffect(() => {
    onSelect(active);
  }, [active, onSelect]);

  const handleLogout = () => {
    localStorage.removeItem("adminToken");
    localStorage.removeItem("adminName");
    router.push("/admin/login");
  };

  return (
    <div className="sidebar">
      <h2 className="sidebar-title">Dashboard</h2>

      <ul className="sidebar-menu">
        {menuItems.map((item) => (
          <li
            key={item.key}
            className={`sidebar-item ${active === item.key ? "active" : ""}`}
            onClick={() => setActive(item.key)}
          >
            {item.name}
          </li>
        ))}
      </ul>

      <button
        onClick={handleLogout}
        style={{ marginTop: "20px", padding: "10px", width: "100%" }}
      >
        Logout
      </button>
    </div>
  );
}

export default Sidebar;