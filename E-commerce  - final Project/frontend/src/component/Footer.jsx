import { useState } from "react";
import { FaChevronUp } from "react-icons/fa";
import "./ui/Footer.css";

const ABOUT_TEXT =
  "What can be more convenient than having all the assortment of any-type-of-products in one place? When you don't have to dash to different shops looking for a specific brand, whether it is a bathroom cleaner or an activity tracker. All-in-one-shop, this is a way to save your time and money.";

const COLUMNS = [
  {
    title: "Categories",
    links: [
      "Clothing and Accessories",
      "Computers and Printers",
      "Food and Gift Baskets",
      "Furniture",
      "Gift Cards and Tickets",
      "Goods for Children",
      "Health and Beauty",
      "Home and Decor",
    ],
  },
  {
    title: "Information",
    links: [
      "About Us",
      "Catalog",
      "Contact Us",
      "Collections",
      "Password",
      "Privacy Policy",
      "Blog",
    ],
  },
  {
    title: "My Account",
    links: [
      "My Account",
      "Log in",
      "My Addresses",
      "My Orders",
      "Password",
      "Contact Us",
      "Latest News",
    ],
  },
];

const slug = (s) => `#${s.toLowerCase().replace(/\s+/g, "-")}`;

export default function Footer() {
  const [email, setEmail] = useState("");

  const handleSubscribe = (e) => {
    e.preventDefault();
    console.log("Subscribe:", email);
    setEmail("");
  };

  return (
    <footer className="site-footer bg-white">
      <div className="container">
        {/* Subscribe band */}
        <div className="subscribe-band d-flex align-items-center">
          <p className="subscribe-text m-0">
            Subscribe to our emails for coupons, deals and more
          </p>
          <form className="d-flex subscribe-form" onSubmit={handleSubscribe}>
            <input
              type="email"
              className="form-control subscribe-input"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
            <button type="submit" className="btn subscribe-btn">
              SUBSCRIBE
            </button>
          </form>
        </div>

        {/* Link columns */}
        <div className="row footer-columns">
          <div className="col-12 col-md-6 col-lg-3">
            <h5 className="footer-title">About our company</h5>
            <p className="footer-text">{ABOUT_TEXT}</p>
          </div>

          {COLUMNS.map((col) => (
            <div className="col-12 col-md-6 col-lg-3" key={col.title}>
              <h5 className="footer-title">{col.title}</h5>
              <ul className="list-unstyled m-0">
                {col.links.map((link) => (
                  <li key={link}>
                    <a href={slug(link)} className="footer-link">
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Copyright */}
        <div className="copyright-bar text-center">
          ©Shoprom. Powered by Shopify
        </div>
      </div>

      <button
        type="button"
        className="back-to-top"
        aria-label="Back to top"
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      >
        <FaChevronUp size={12} />
      </button>
    </footer>
  );
}