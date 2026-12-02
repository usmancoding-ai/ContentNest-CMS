"use client";
import { useEffect, useState } from "react";
import "./UI.css";
import PageLoader from "./PageLoader";
export default function Entries() {
  const [contacts, setContacts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`${process.env.NEXT_PUBLIC_API}/contact`)
      .then((res) => res.json())
      .then((data) => {
        setContacts(data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  return (
    <div className="entries-container" style={{ padding: "20px" }}>
      <h2 style={{ marginBottom: "15px" }}>Contact Entries</h2>

      {loading ? (
          <PageLoader />
      ) : contacts.length === 0 ? (
        <p>No entries found</p>
      ) : (
        <div
          className="entries-list"
          style={{ display: "flex", flexDirection: "column", gap: "12px" }}
        >
          {contacts.map((item, index) => (
            <div
              key={item._id}
              className="entry-card"
              style={{
                border: "1px solid #ddd",
                padding: "15px",
                borderRadius: "10px",
                background: "#fff",
                boxShadow: "0 2px 6px rgba(0,0,0,0.05)",
              }}
            >
              {/* Entry Number */}
              <div
                style={{
                  fontWeight: "bold",
                  marginBottom: "10px",
                  color: "#333",
                }}
              >
                #{index + 1} Entry
              </div>

              <p><b>Type:</b> {item.inquiryType}</p>
              <p><b>Name:</b> {item.name}</p>
              <p><b>Email:</b> {item.email}</p>
              <p><b>Subject:</b> {item.subject}</p>

              <div
                style={{
                  marginTop: "8px",
                  padding: "10px",
                  background: "#f9f9f9",
                  borderRadius: "6px",
                }}
              >
                <b>Message:</b>
                <p style={{ marginTop: "5px" }}>{item.message}</p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}