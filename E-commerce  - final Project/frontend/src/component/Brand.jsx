import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "./ui/Brand.css";

// Add your own logo files in `logo` (e.g. "/logos/geox.png").
// If `logo` is empty, the brand name is shown as plain text instead.
const brands = [
  { name: "Level Shoes", logo: "" },
  { name: "Geox", logo: "" },
  { name: "Sava", logo: "" },
  { name: "Boxfresh", logo: "" },
  { name: "Ahinsa Shoes", logo: "" },
  { name: "Converse", logo: "" },
  { name: "Lacoste", logo: "" },
  { name: "Jimmy Choo", logo: "" },
  { name: "Pleaser", logo: "" },
  { name: "Ellie", logo: "" },
  { name: "Clarks", logo: "" },
  { name: "New Balance", logo: "" },
];

export default function ShopByBrand() {
  return (
    <div className="container py-4">
      <div className="brand-section">
        <h6 className="brand-heading text-center mb-5">SHOP BY BRAND</h6>

        <div className="row row-cols-2 row-cols-md-3 row-cols-lg-4 g-0 text-center">
          {brands.map((b) => (
            <div className="col brand-cell" key={b.name}>
              <a href="#" className="brand-link" title={b.name}>
                {b.logo ? (
                  <img src={b.logo} alt={b.name} className="brand-logo" />
                ) : (
                  <span className="brand-name">{b.name}</span>
                )}
              </a>
            </div>
          ))}
        </div>

        <div className="text-center mt-4">
          <button className="btn brand-btn text-white px-4">
            SEE ALL BRANDS
          </button>
        </div>
      </div>
    </div>
  );
}