
"use client";

import React, { useState } from "react";

export default function MediaManager({ onSelect }) {
  const [uploading, setUploading] = useState(false);
  const [mediaList, setMediaList] = useState([]);

  const handleUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    setUploading(true);

    const formData = new FormData();
    formData.append("image", file);

    try {
      const res = await fetch(`${process.env.NEXT_PUBLIC_API}/media/upload`, {
        method: "POST",
        body: formData,
      });

      const data = await res.json();

      if (data.url) {
        const imgTag = `<img src="${data.url}" />`; // 🔥 IMPORTANT

        setMediaList((prev) => [data.url, ...prev]);

        // send FULL HTML img tag
        onSelect(imgTag);
      }
    } catch (err) {
      console.log(err);
    } finally {
      setUploading(false);
    }
  };

  return (
    <div>
      <h2>Media Manager</h2>

      <input type="file" onChange={handleUpload} disabled={uploading} />

      {uploading && <p>Uploading...</p>}

      <div style={{ display: "flex", gap: "10px", marginTop: "10px" }}>
        {mediaList.map((url, idx) => (
          <img
            key={idx}
            src={url}
            style={{
              width: "100px",
              height: "100px",
              objectFit: "cover",
              cursor: "pointer",
            }}
            onClick={() => onSelect(`<img src="${url}" />`)}
          />
        ))}
      </div>
    </div>
  );
}