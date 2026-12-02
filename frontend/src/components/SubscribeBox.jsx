// components/SubscribeBox.jsx
"use client";
import Link from "next/link";
import { useState } from "react";

export default function SubscribeBox() {
    const [email, setEmail] = useState("");
    const [msg, setMsg] = useState("");

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!email) return;

        try {
            const res = await fetch(`${process.env.NEXT_PUBLIC_API}/subscribe`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ email }),
            });

            const data = await res.json(); // backend se message le lo

            if (res.ok) {
                setMsg(data.message); // "Subscribed successfully!"
                setEmail(""); // form clear
            } else {
                setMsg(data.message); // "Email already subscribed" ya "Email required"
            }
        } catch (err) {
            setMsg("Something went wrong."); // network ya server error
        }
    };

    return (
        <>
        <div>
            <div className="sub-bar"><span></span></div>
            <div className="subscribe-box" style={{ padding: "20px" }}>
    
                <h2>Sign up for ContentNest</h2>
                <h3>Join the ContentNest Community</h3>
                <p>Subscribe to receive our latest articles, trending stories, and weekly insights directly in your inbox.</p>
                <form onSubmit={handleSubmit} className="form-subs">
                    <input
                        type="email"
                        placeholder="E-mail address"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                        style={{ padding: "8px", width: "100%", marginBottom: "10px" }}
                    />
                    <button type="submit" style={{ padding: "8px 12px", width: "100%" }}>Subscribe</button>
                </form>
                {msg && <p>{msg}</p>}
                <p style={{ fontSize: "12px" }}>
                    By signing up, you agree to our <Link href="/privacy" className="text-blue-500">Privacy Policy</Link>
                </p>
            </div>
            </div>
        </>
    );
}
