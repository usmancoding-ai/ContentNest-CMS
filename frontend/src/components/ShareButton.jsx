"use client";
import React, { useState } from "react";

export default function ShareButton() {
  const [open, setOpen] = useState(false);

  const toggleOpen = () => setOpen(!open);

  const url = encodeURIComponent(window.location.href);

  return (
    <div className="share-wrapper">
      <button className="share-btn" onClick={toggleOpen}>
        📤 Share
      </button>

      <div className={`share-dropdown ${open ? "open" : ""}`}>
        <a
          href={`https://www.facebook.com/sharer/sharer.php?u=${url}`}
          target="_blank"
        >
          Facebook
        </a>
        <a href={`https://twitter.com/intent/tweet?url=${url}`} target="_blank">
          Twitter
        </a>
        <a href={`https://wa.me/?text=${url}`} target="_blank">
          WhatsApp
        </a>
      </div>
    </div>
  );
}