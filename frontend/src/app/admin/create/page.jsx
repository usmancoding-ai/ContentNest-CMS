"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { TextInput, Button } from "@mantine/core";
export default function AdminCreate() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await fetch(`${process.env.NEXT_PUBLIC_API}/auth/register`, {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({ name, email, password }),
});
      const data = await res.json();
      alert(data.message);

      if (data.success) router.push("/admin/login");
    } catch (err) {
      alert("Error creating admin");
    } finally {
      setLoading(false);
    }
  };
useEffect(() => {
    const token = localStorage.getItem("token");

    if (!token) {
      router.push("/admin/login");
    }
  }, []);
  
  return (
    <div style={{ padding: 20 }}>
      <h2>Create Admin</h2>
      <form onSubmit={handleSubmit}>
        <TextInput label="Name" value={name} onChange={(e) => setName(e.target.value)} required />
        <TextInput label="Email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
        <TextInput label="Password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} required />
        <Button type="submit" disabled={loading} style={{ marginTop: 10 }}>
          {loading ? "Creating..." : "Create Admin"}
        </Button>
      </form>
    </div>
  );
}
