"use client";
import React, { useState, useEffect } from "react";
import Banner from "@/components/Banner";


export default function ContactClient() {
  const [formData, setFormData] = useState({
    inquiryType: "",
    name: "",
    email: "",
    subject: "",
    message: ""
  });

 
  const [submitLoading, setSubmitLoading] = useState(false); 
  const [submitMsg, setSubmitMsg] = useState({ text: "", type: "" });


  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitLoading(true);
    setSubmitMsg({ text: "", type: "" });

    try {
      const res = await fetch(`${process.env.NEXT_PUBLIC_API}/contact`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData)
      });

      if (!res.ok) throw new Error("Network error");

      const data = await res.json();
      setSubmitMsg({ text: data.message || "Message sent successfully!", type: "success" });
      setFormData({ inquiryType: "", name: "", email: "", subject: "", message: "" });

    } catch {
      setSubmitMsg({ text: "Unable to send message. Please try again later.", type: "error" });
    } finally {
      setSubmitLoading(false);
    }
  };

  return (
    <>
    

      
        <div className="main-page-contact">
          <Banner />
          <div className="contactPage-container">
            <div className="form-width">
              <h1 className="contactPage-title">Contact Us</h1>
              <p>For Enquiries, please fill out the form below:</p>
              <form className="contactPage-form" onSubmit={handleSubmit}>
                <label htmlFor="inquiryType">
                  To <span className="required-star">*</span>
                </label>
                <select
                  name="inquiryType"
                  id="inquiryType"
                  value={formData.inquiryType}
                  onChange={handleChange}
                  required
                >
                  <option value="">-- Please select --</option>
                  <option value="Media & PR">Media & PR</option>
                  <option value="General Enquiries">General Enquiries</option>
                  <option value="Distribution">Distribution</option>
                  <option value="Content Sales">Content Sales</option>
                  <option value="Advertising">Advertising</option>
                </select>

                <label htmlFor="name">
                  Name <span className="required-star">*</span>
                </label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Your Name"
                  required
                />

                <label htmlFor="email">
                  Email <span className="required-star">*</span>
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Your Email"
                  required
                />

                <label htmlFor="subject">
                  Subject <span className="required-star">*</span>
                </label>
                <input
                  type="text"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  placeholder="Subject"
                  required
                />

                <label htmlFor="message">
                  Message <span className="required-star">*</span>
                </label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Your Message"
                  rows="5"
                  required
                ></textarea>

                <button type="submit" className="contactPage-btn" disabled={submitLoading}>
                  {submitLoading ? (
                    <>
                      <span className="spinner"></span> Sending...
                    </>
                  ) : (
                    "Send Message"
                  )}
                </button>

                {submitMsg.text && (
                  <p className={submitMsg.type === "success" ? "contactPage-success" : "contactPage-error"}>
                    {submitMsg.text}
                  </p>
                )}
              </form>
            </div>
          </div>
        </div>
      
    </>
  );
}
