"use client";
import React, { useEffect } from "react";

function AlertMessage({ message, type, onClose }) {

  useEffect(() => {
    if (!message) return;

    const timer = setTimeout(() => {
      onClose();
    }, 3000);

    return () => clearTimeout(timer);
  }, [message, onClose]);

  const styles = {
    position: "fixed",
    top: "20px",
    right: "20px",
    padding: "12px 20px",
    borderRadius: "6px",
    color: "#fff",
    fontWeight: "bold",
    zIndex: 9999,
    backgroundColor: type === "success" ? "#28a745" : "#dc3545"
  };

  return (
    <div style={styles}>
      {message}
    </div>
  );
}

export default AlertMessage;