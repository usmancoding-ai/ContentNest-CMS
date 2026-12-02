"use client";
import React, { useEffect, useState } from "react";
export default function MediaSidebar() {
  const [mediaList, setMediaList] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchMedia = async () => {
      try {
        const res = await fetch(`${process.env.NEXT_PUBLIC_API}/media/all`)
      

        if (!res.ok) {
          setError("Failed to load media");
          return;
        }

        const data = await res.json();

        if (!Array.isArray(data)) {
          setError("Invalid media data");
          return;
        }

        setMediaList(data);
      } catch {
        setError("Network error: Unable to fetch media");
      }
    };

    fetchMedia();
  }, []);

  return (
    <div className="media-sidebar">
      <h3>All Media</h3>

      {/* UI Error */}
      {error && (
        <p style={{ color: "red", marginTop: "10px" }}>
          {error}
        </p>
      )}

      <div style={{ display: "flex", gap: "10px", marginTop: "20px", flexWrap: "wrap" }}>
        {mediaList.length > 0 ? (
          mediaList.map((img) => (
            <img
              key={img.public_id}
              src={img.secure_url}
              alt="media"
              style={{
                width: "100px",
                height: "100px",
                objectFit: "cover",
                borderRadius: "6px",
              }}
            />
          ))
        ) : (
          <p style={{ fontStyle: "italic", color: "#888" }}>
            No images available
          </p>
        )}
      </div>
    </div>
  );
}
