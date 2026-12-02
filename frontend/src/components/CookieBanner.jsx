

"use client";
import { useState, useEffect } from "react";
import { cookieTypes } from "./cookieTypes";

export default function CookieBanner() {
  const [showBanner, setShowBanner] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const [cookiesAllowed, setCookiesAllowed] = useState({});
  const [expanded, setExpanded] = useState({});
  const [error, setError] = useState("");

  useEffect(() => {
    try {
      const consent = localStorage.getItem("cookie-consent");

      if (!consent) {
        setShowBanner(true);
      } else {
        setCookiesAllowed(JSON.parse(consent));
      }
    } catch {
      setError("Failed to load cookie preferences");
      setShowBanner(true);
    }
  }, []);

  const handleAcceptAll = () => {
    try {
      const all = Object.fromEntries(cookieTypes.map(c => [c.key, true]));
      localStorage.setItem("cookie-consent", JSON.stringify(all));
      setCookiesAllowed(all);
      setShowBanner(false);
      enableScripts(all);
    } catch {
      setError("Failed to save cookie preferences");
    }
  };

  const handleRejectAll = () => {
    try {
      const necessaryOnly = Object.fromEntries(
        cookieTypes.map(c => [c.key, c.required])
      );
      localStorage.setItem("cookie-consent", JSON.stringify(necessaryOnly));
      setCookiesAllowed(necessaryOnly);
      setShowBanner(false);
      enableScripts(necessaryOnly);
    } catch {
      setError("Failed to save cookie preferences");
    }
  };

  const handleSaveSettings = () => {
    try {
      localStorage.setItem("cookie-consent", JSON.stringify(cookiesAllowed));
      setShowSettings(false);
      setShowBanner(false);
      enableScripts(cookiesAllowed);
    } catch {
      setError("Failed to save settings");
    }
  };

  const handleToggle = (key) => {
    setCookiesAllowed(prev => ({ ...prev, [key]: !prev[key] }));
  };

  const toggleExpand = (key) => {
    setExpanded(prev => ({ ...prev, [key]: !prev[key] }));
  };

  const enableScripts = (consent) => {
    try {
      if (consent.analytics) console.log("Analytics scripts enabled");
      if (consent.marketing) console.log("Marketing scripts enabled");
      if (consent.social) console.log("Social media scripts enabled");
    } catch {
      setError("Failed to enable scripts");
    }
  };

  if (!showBanner) return null;

  return (
    <>
      {/* Error message only */}
      {error && (
        <p style={{ color: "red", textAlign: "center" }}>
          {error}
        </p>
      )}

      {/* Bottom Banner */}
      {!showSettings && (
        <div className="cookie-banner-bottom">
          <div className="container cokies-display">
            <div className="cokies-p">
              <h3>Delivering Trusted News with Integrity and Transparency</h3>
              <p>
                We use cookies and similar technologies to improve your browsing experience, analyze traffic, personalize content, and enhance site performance. You can manage your preferences anytime in cookie settings.
              </p>
            </div>

            <div className="banner-buttons">
              <button className="accept-btn" onClick={handleAcceptAll}>
                Allow all
              </button>

              <button
                className="settings-btn"
                onClick={() => setShowSettings(true)}
              >
                Cookie preferences
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Settings Modal */}
      {showSettings && (
        <div className="cookie-modal-overlay">
          <div className="cookie-modal">
            <button className="close-btn" onClick={() => setShowSettings(false)}>
              ×
            </button>

            <h2>Privacy Preference Center</h2>

            <div className="cookie-settings">
              {cookieTypes.map(c => (
                <div key={c.key} className="cookie-setting">
                  <div
                    className={`cookie-heading ${expanded[c.key] ? "expanded" : ""}`}
                    onClick={() => toggleExpand(c.key)}
                  >
                    <span>{c.label}</span>

                    <label className="switch">
                      <input
                        type="checkbox"
                        checked={cookiesAllowed[c.key] || c.required}
                        disabled={c.required}
                        onChange={() => handleToggle(c.key)}
                      />
                      <span className="slider round"></span>
                    </label>
                  </div>

                  <div
                    className={`cookie-description-accordion ${
                      expanded[c.key] ? "show" : ""
                    }`}
                  >
                    <p>
                      {c.description ||
                        "Short explanation why this cookie is used."}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <button className="confirm-btn" onClick={handleSaveSettings}>
              Confirm My Choices
            </button>
          </div>
        </div>
      )}
    </>
  );
}