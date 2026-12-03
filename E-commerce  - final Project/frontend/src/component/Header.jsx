
import { Link } from "react-router-dom";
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

        <div className="top-bar d-flex justify-content-between align-items-center">
          <span className="top-text">
            ORDER ONLINE OR CALL US (1800) 000 8808
          </span>

          <div className="top-links d-flex align-items-center gap-4">
            <Link to="/account" aria-label="Account">
              <FaUser />
            </Link>

            <Link to="/wishlist" className="wishlist">
              <FaHeart />
              WISHLIST
            </Link>

            <button className="currency">
              USD <FaChevronDown />
            </button>
          </div>
        </div>

        {/* Logo Search Cart */}
        <div className="header-middle row align-items-center">

          {/* Logo */}
          <div className="col-auto logo-col">
            <Link to="/" className="logo">
              <span className="logo-circle">
                <span></span>
              </span>
            </Link>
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

              <button type="submit">SEARCH</button>
            </form>
          </div>

          {/* Cart */}
          <div className="col-auto cart-col">
            <Link to="/cart" className="cart-link">
              <FaShoppingCart />
              <strong>MY CART:</strong>
              <span>0 item(s)</span>
            </Link>
          </div>
        </div>

        {/* Navigation */}
        <nav className="navigation">
          <ul className="nav-list">
            {navItems.map((item) => (
              <li key={item}>
                <Link
                  to={`/${item.toLowerCase().replace(/\s+/g, "-")}`}
                  className={active === item ? "active" : ""}
                  onClick={() => setActive(item)}
                >
                  {item}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

      </div>
    </header>
  );
}

export default Header;
