

"use client";
import React, { useState } from "react";
import "./UI.css";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { FaChevronDown, FaBars } from "react-icons/fa";

// initialCategories ab Layout se prop ke taur par aayengi
function Header({ initialCategories }) {
  const router = useRouter();
  const [searchTerm, setSearchTerm] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);

  // Agar Layout se data nahi milta toh khali array use hogi
  const category = initialCategories || [];

  const handleSearch = () => {
    if (searchTerm.trim()) {
      router.push(`/search?query=${encodeURIComponent(searchTerm)}`);
      setMenuOpen(false);
      setSearchTerm("");
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      handleSearch();
    }
  };

  return (
    <header className="aj-header">
      <div className="header-container">
        <div className="aj-logo">
          <Link href="/">
            <Image 
              src="/aljazeera.webp" 
              alt="ContentNest Logo" 
              width={180} 
              height={50} 
              priority 
            />
          </Link>
        </div>

        <div className="burger" onClick={() => setMenuOpen(!menuOpen)}>
          <FaBars />
        </div>

        <nav className="aj-nav">
          <ul>
            {category.slice(0, 5).map((cat) => (
              <li key={cat._id}>
                <Link href={`/category/${cat.slug}`}>{cat.name}</Link>
              </li>
            ))}

            {category.length > 5 && (
              <li className="more-menu">
                <span className="more-label">
                  More <FaChevronDown />
                </span>
                <ul className="dropdown">
                  {category.slice(5).map((cat) => (
                    <li key={cat._id}>
                      <Link href={`/category/${cat.slug}`}>{cat.name}</Link>
                    </li>
                  ))}
                </ul>
              </li>
            )}
          </ul>
        </nav>

        <div className="aj-search">
          <input
            type="text"
            placeholder="Search..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            onKeyDown={handleKeyDown}
          />
          <button onClick={handleSearch}>Search</button>
        </div>

        {/* Mobile Menu */}
        <div className={`mobile-menu ${menuOpen ? "show" : ""}`}>
          <div className="mobile-search aj-search">
            <input
              type="text"
              placeholder="Search..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              onKeyDown={handleKeyDown}
            />
            <button onClick={handleSearch}>Search</button>
          </div>
          <ul>
            {category.map((cat) => (
              <li key={cat._id}>
                <Link href={`/category/${cat.slug}`} onClick={() => setMenuOpen(false)}>
                  {cat.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </header>
  );
}

export default Header;
