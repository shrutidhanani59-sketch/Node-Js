import React, { useState, useEffect } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "./ui/Hero.css";

// Replace these with your own chair images
const images = [
  "https://geeken.in/storage/466/conversions/206-x600.webp",
  "https://cdn.shopify.com/s/files/1/0787/5375/9521/files/watch-c.png?v=1781594175",
  "https://png.pngtree.com/png-clipart/20250527/original/pngtree-pink-perfume-bottle-luxury-fragrance-cosmetic-glass-container-elegant-scent-women-png-image_21081880.png",
];

export default function Herosection() {
  const [index, setIndex] = useState(0);

  const prev = () => setIndex((i) => (i === 0 ? images.length - 1 : i - 1));
  const next = () => setIndex((i) => (i === images.length - 1 ? 0 : i + 1));

  // Auto-slide every 4 seconds (remove this block if you don't want it)
  useEffect(() => {
    const timer = setInterval(next, 4000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="container">
      <div className="hero position-relative bg-light">
        <div className="row align-items-center h-100 g-0">
          {/* Fixed text - never changes */}
          <div className="col-md-6 px-5 py-5">
            <h1 className="hero-title">
              We Ship Over 45 Million Products Worldwide
            </h1>
            <button className="btn btn-info text-white fw-bold mt-4 px-4 py-2">
              SHOP NOW
            </button>
          </div>

          {/* Only the image changes */}
          <div className="col-md-6 hero-img-wrap">
            {images.map((src, i) => (
              <img
                key={i}
                src={src}
                alt={`slide-${i + 1}`}
                className={`hero-img ${i === index ? "active" : ""}`}
              />
            ))}
          </div>
        </div>

        {/* Arrows */}
        <div className="hero-arrows">
          <button className="btn btn-link text-dark fs-4" onClick={prev}>
            &#8249;
          </button>
          <button className="btn btn-link text-dark fs-4" onClick={next}>
            &#8250;
          </button>
        </div>
      </div>
    </div>
  );
}

 