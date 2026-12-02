
import { useState } from "react";
import {
  FaUser,
  FaHeart,
  FaChevronDown,
  FaShoppingCart,
} from "react-icons/fa";

import "./ui/Header.css";

const navItems = [
  "Home",
  "Collection",
  "Catalog",
  "Sale",
  "Blog",
  "About Us",
];

function Header() {
  const [active, setActive] = useState("Home");
  const [search, setSearch] = useState("");

  const handleSearch = (e) => {
    e.preventDefault();
    console.log("Search:", search);
  };

  return (
    <header className="main-header">

      <div className="container">

        {/* Top Bar */}
        <div className="top-bar d-flex justify-content-between align-items-center">

          <span className="top-text">
            ORDER ONLINE OR CALL US (1800) 000 8808
          </span>

          <div className="top-links d-flex align-items-center gap-4">

            <a href="#account" aria-label="Account">
              <FaUser />
            </a>

            <a href="#wishlist" className="wishlist">
              <FaHeart />
              WISHLIST
            </a>

            <button className="currency">
              USD <FaChevronDown />
            </button>

          </div>
        </div>

        {/* Logo Search Cart */}
        <div className="header-middle row align-items-center">

          {/* Logo */}
          <div className="col-auto logo-col">
            <a href="/" className="logo">
              <span className="logo-circle">
                <span></span>
              </span>
            </a>
          </div>

          {/* Search */}
          <div className="col search-col">
            <form className="search-form" onSubmit={handleSearch}>

              <input
                type="text"
                placeholder="Search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />

              <button type="submit">
                SEARCH
              </button>

            </form>
          </div>

          {/* Cart */}
          <div className="col-auto cart-col">
            <a href="#cart" className="cart-link">

              <FaShoppingCart />

              <strong>MY CART:</strong>

              <span>0 item(s)</span>

            </a>
          </div>

        </div>

        {/* Navigation */}
        <nav className="navigation">

          <ul className="nav-list">

            {navItems.map((item) => (
              <li key={item}>
                <a
                  href={`#${item.toLowerCase().replace(/\s+/g, "-")}`}
                  className={active === item ? "active" : ""}
                  onClick={() => setActive(item)}
                >
                  {item}
                </a>
              </li>
            ))}

          </ul>

        </nav>

      </div>

    </header>
  );
}

export default Header;
