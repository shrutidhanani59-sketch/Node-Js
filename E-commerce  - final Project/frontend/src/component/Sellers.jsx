import React, { useState, useEffect } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";
import { FaTruck } from "react-icons/fa";
import "./ui/Sellers.css";

// Stand-in photos (random). Replace each `img` with your own image.
const products = [
  {
    id: 1,
    title: "Burt's Bees Baby Bee Getting Started Gift Set",
    img: "https://picsum.photos/seed/bees/600/600",
    price: "$12.00",
  },
  {
    id: 2,
    title: "Celtic Cross iPhone 6 Case Eco Friendly Bamboo ...",
    img: "https://picsum.photos/seed/bamboo/600/600",
    price: "$22.00",
  },
  {
    id: 3,
    title: "Chef'n Buttercup Butter Maker",
    img: "https://picsum.photos/seed/butter/600/600",
    price: "$12.00 – $14.00",
  },
  {
    id: 4,
    title: "Cressi Pro Light Open Heel Diving Fin",
    img: "https://picsum.photos/seed/fins/600/600",
    oldPrice: "$65.00",
    price: "$55.00",
  },
  {
    id: 5,
    title: "Product Five",
    img: "https://picsum.photos/seed/shoe5/600/600",
    price: "$30.00",
  },
  {
    id: 6,
    title: "Product Six",
    img: "https://picsum.photos/seed/shoe6/600/600",
    price: "$45.00 – $60.00",
  },
];

function useVisibleCount() {
  const calc = () => {
    const w = window.innerWidth;
    if (w < 576) return 1;
    if (w < 768) return 2;
    if (w < 992) return 3;
    return 4;
  };
  const [count, setCount] = useState(calc);
  useEffect(() => {
    const onResize = () => setCount(calc());
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);
  return count;
}

export default function BestSellers() {
  const visible = useVisibleCount();
  const [index, setIndex] = useState(0);
  const maxIndex = Math.max(products.length - visible, 0);

  useEffect(() => {
    setIndex((i) => Math.min(i, maxIndex));
  }, [maxIndex]);

  // slide one card at a time (loops around)
  const next = () => setIndex((i) => (i >= maxIndex ? 0 : i + 1));
  const prev = () => setIndex((i) => (i <= 0 ? maxIndex : i - 1));

  return (
    <div className="container py-4">
      <h6 className="bs-heading text-center mb-4">
        BEST SELLERS IN SPORT SHOES CATEGORY
      </h6>

      {/* Product slider */}
      <div className="bs-wrap position-relative">
        <button className="bs-arrow left" onClick={prev} aria-label="Previous">
          <FiChevronLeft />
        </button>

        <div className="bs-viewport">
          <div
            className="bs-track"
            style={{ transform: `translateX(-${index * (100 / visible)}%)` }}
          >
            {products.map((p) => (
              <div
                className="bs-item"
                key={p.id}
                style={{ flex: `0 0 ${100 / visible}%` }}
              >
                <div className="bs-img-box">
                  <img src={p.img} alt={p.title} />
                </div>
                <p className="bs-title mt-4 mb-1">{p.title}</p>
                <div className="bs-price">
                  {p.oldPrice && (
                    <span className="old-price me-2">{p.oldPrice}</span>
                  )}
                  <span>{p.price}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <button className="bs-arrow right" onClick={next} aria-label="Next">
          <FiChevronRight />
        </button>
      </div>

      {/* Promo banners */}
      <div className="row g-3 mt-5">
        <div className="col-12 col-lg-8">
          <div className="promo promo-light">
            <div className="promo-text">
              <h5 className="mb-1">Free 2-Day Delivery On Millions Of Items</h5>
              <small>On orders of $35 or more</small>
            </div>
            <img
              src="https://picsum.photos/seed/delivery/500/208"
              alt="Free delivery"
              className="promo-img"
            />
          </div>
        </div>

        <div className="col-12 col-lg-4">
          <div className="promo promo-blue">
            <div className="promo-text text-white">
              <h5 className="mb-1">Fast Store Pickup.</h5>
              <small className="fw-semibold">Ready in one hour.</small>
            </div>
            <FaTruck className="promo-icon" />
          </div>
        </div>
      </div>
    </div>
  );
}