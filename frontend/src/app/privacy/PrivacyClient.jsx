"use client";
import React, { useState, useEffect } from "react";


export default function PrivacyClient() {

  

  return (
   <>
  <main className="policy-container">
    <div className="policy-content">
      <h1 className="policy-title">Privacy Policy</h1>
      <div className="policy-section">
        <h2>Your Privacy Matters</h2>
        <p>
          At ContentNest, we take your privacy seriously. This policy outlines how we handle 
          the information collected during your visit to our platform. Our goal is to provide 
          you with a safe and transparent browsing experience while you explore our insightful articles 
          on technology, AI tools, fitness, and sports.
        </p>
      </div>

      <div className="policy-section">
        <h2>Information We Collect</h2>
        <p>
          When you visit ContentNest, we automatically collect some non-personal data such as 
          your browser type, device info, and which pages you enjoy reading the most. 
          If you choose to subscribe to our notifications or contact us directly, we may 
          collect your email address to provide the requested service. We do not collect 
          any sensitive data without your explicit consent.
        </p>
      </div>

      <div className="policy-section">
        <h2>Cookies & Advertising</h2>
        <p>
          We use cookies to understand how you use our site and to remember your preferences. 
          ContentNest also partners with third-party vendors, including <strong>Google AdSense</strong>, 
          which use cookies (such as the DART cookie) to serve ads based on your previous 
          visits to our website or other sites on the internet. You can choose to opt-out 
          of personalized advertising by visiting your browser’s ad settings.
        </p>
      </div>

      <div className="policy-section">
        <h2>Third-Party Services</h2>
        <p>
          To keep ContentNest running smoothly, we use analytics and notification tools (like 
          Firebase or Google Analytics). These services help us track traffic patterns and 
          send updates. Please note that these third parties have their own privacy 
          policies, and we encourage you to review them to understand how they handle data.
        </p>
      </div>

      <div className="policy-section">
        <h2>External Links</h2>
        <p>
          Our articles often link to reputable sources like official tech documentation, trusted 
          fitness platforms, or authoritative sports resources. While we only link to trusted 
          platforms, we are not responsible for the privacy practices or content of these external 
          websites. Always check the policy of any site you visit through a link.
        </p>
      </div>

      <div className="policy-section">
        <h2>Data Security</h2>
        <p>
          We implement standard security protocols to protect your information from unauthorized 
          access. While no method of online transmission is 100% secure, we work hard to 
          keep your interaction with ContentNest as safe as possible.
        </p>
      </div>

      <div className="policy-section">
        <h2>Updates to This Policy</h2>
        <p>
          As ContentNest grows, we may update this Privacy Policy to reflect new features 
          or legal requirements. By continuing to use our site, you agree to the terms 
          outlined here. We recommend checking this page occasionally to stay informed.
        </p>
      </div>
    </div>
  </main>
</>
  );
}
