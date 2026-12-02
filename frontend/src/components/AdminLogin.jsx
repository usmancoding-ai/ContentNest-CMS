"use client";

import { useState } from "react";
import { TextInput, PasswordInput, Button } from "@mantine/core";
import { useRouter } from "next/navigation";

export default function AdminLogin({ onLogin }) {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const res = await fetch(`${process.env.NEXT_PUBLIC_API}/auth/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      // Server response error
      if (!res.ok) {
        throw new Error("Server response error");
      }

      const data = await res.json();

      // Invalid credentials
      if (!data.success) {
        setError(data.message || "Invalid email or password");
        return;
      }

      // Success
      localStorage.setItem("adminToken", data.token);
      localStorage.setItem("adminName", data.admin.name);

      onLogin?.(data);
      router.push("/admin/dashboard");
    } catch (err) {
      // Network / server errors
      if (err.message === "Failed to fetch") {
        setError("No internet connection or server is down");
      } else {
        setError("Login failed, please try again");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      style={{ maxWidth: 400, margin: "auto", padding: 20 }}
    >
      <h2>Admin Login</h2>

      {/* Error message */}
      {error && <p style={{ color: "red" }}>{error}</p>}

      <TextInput
        label="Email"
        placeholder="admin@example.com"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        required
        disabled={loading}
      />

      <PasswordInput
        label="Password"
        placeholder="Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        required
        disabled={loading}
        mt="sm"
      />

      <Button type="submit" fullWidth mt="md" loading={loading}>
        Login
      </Button>
    </form>
  );
}