"use client";
import React, { useState, useEffect } from "react";

export default function AboutClient() {
  const [showLoader, setShowLoader] = useState(true);



  return (
  <>
  <main className="policy-container">
    <h1 className="policy-title">About ContentNest</h1>
    
    <section className="policy-section">
      <h2>Our Story: Bridging the Gap</h2>
      <p>
        Welcome to ContentNest, your premier destination for high-quality technology tutorials, 
        cutting-edge AI tool insights, practical fitness guides, and deep sports analysis. Our journey 
        began with a clear and ambitious vision: to create a centralized "nest" where reliable, 
        authentic, and actionable knowledge lives.
      </p>
      <p>
       In a digital world filled with noise, we felt the need for a platform that empowers readers 
       by providing them with highly researched guides and the technical expertise they need to stay 
       ahead in a fast-paced world.
      </p>
    </section>

    <section className="policy-section">
      <h2>Our Mission & Vision</h2>
      <p>
        Our mission is to inform, inspire, and connect. We aim to simplify the complexities of modern 
        technology—from full-stack development and AI automation to the core techniques of muscle building, 
        healthy nutrition, and athletic sports analytics.
      </p>
      <p>
        We are building more than just a multi-niche blog; we are building a platform where self-improvement 
        and technical growth go hand in hand. We strive to foster a global community of developers, fitness 
        enthusiasts, and tech-savvy individuals who are passionate about scaling their skills.
      </p>
    </section>

    <section className="policy-section">
      <h2>What We Offer</h2>
      <p>
        At ContentNest, we don't just scratch the surface. We provide:
      </p>
      <ul style={{ lineHeight: '1.8', paddingLeft: '20px', marginTop: '10px' }}>
        <li><strong>Tech & AI Insights:</strong> Step-by-step tutorials, programming workflows, and innovative AI tool use cases.</li>
        <li><strong>Fitness & Nutrition Guides:</strong> Practical workout strategies, muscle-building plans, and research-backed dietary advice.</li>
        <li><strong>In-depth Sports Analytics:</strong> Deep-dive analysis and technical breakdowns of global sports and competitive trends.</li>
      </ul>
    </section>

    <section className="policy-section">
      <h2>The Team Behind the Nest</h2>
      <p>
        Behind every article is a dedicated team of passionate full-stack developers, certified fitness 
        enthusiasts, and digital content creators. We work tirelessly around the clock to curate content 
        that is not only engaging but also serves as a highly reliable reference. Our diverse backgrounds 
        allow us to approach tech and wellness from multiple angles, ensuring you get accurate, 
        real-world insights every single time.
      </p>
    </section>

    <section className="policy-section">
      <h2>Our Core Values</h2>
      <p>
        Everything we do is guided by three main pillars:
      </p>
      <p>
        <strong>Quality:</strong> We prioritize depth and practical accuracy. Every tutorial, code snippet, and fitness guide is thoroughly verified.<br/>
        <strong>Transparency:</strong> We believe in honest documentation and clear, unbiased sharing of digital knowledge.<br/>
        <strong>Community:</strong> Your trust is our greatest reward. We grow when our readers level up their skills and stay informed.
      </p>
    </section>

    <section className="policy-section">
      <h2>Join Our Growing Community</h2>
      <p>
        ContentNest is a collaborative space. We encourage our readers to engage, share their perspectives, 
        and join the conversation. Whether you are here to debug a complex web application, master a new AI tool, 
        or optimize your gym routine, you are a vital part of our nest.
      </p>
      <p style={{ marginTop: '15px', fontWeight: 'bold' }}>
        Stay Curious. Stay Driven. Stay with ContentNest.
      </p>
    </section>
  </main>
</>
  );
}
