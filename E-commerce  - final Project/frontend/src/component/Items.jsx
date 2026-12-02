import React, { useState, useEffect } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";
import { FaBan, FaRegHeart, FaSearchPlus } from "react-icons/fa";
import "./ui/Items.css";

// Stand-in photos (random). Replace each `img` with your own image.
const products = [
  {
    id: 1,
    title: "Jack Wolfskin Men's Gecko Fleece Pullover",
    img: "https://picsum.photos/seed/fleece/600/600",
    price: "$46.00",
  },
  {
    id: 2,
    title: "Golden State Fruit California Fruit Gift Box",
    img: "https://picsum.photos/seed/fruitbox/600/600",
    price: "$45.00 – $51.00",
  },
  {
    id: 3,
    title: "Douwe Egberts Excellent Aroma Whole Beans Coffe...",
    img: "https://picsum.photos/seed/coffee/600/600",
    price: "$31.00",
    unavailable: true,
  },
  {
    id: 4,
    title: "Cressi Pro Light Open Heel Diving Fin",
    img: "https://picsum.photos/seed/divingfin/600/600",
    oldPrice: "$65.00",
    price: "$55.00",
  },
  {
    id: 5,
    title: "Product Five",
    img: "https://picsum.photos/seed/item5/600/600",
    price: "$20.00",
  },
  {
    id: 6,
    title: "Product Six",
    img: "https://picsum.photos/seed/item6/600/600",
    price: "$35.00 – $40.00",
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

export default function Items() {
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
      <h6 className="mv-heading text-center mb-4">MOST-VIEWED ITEMS</h6>

      <div className="mv-wrap position-relative">
        <button className="mv-arrow left" onClick={prev} aria-label="Previous">
          <FiChevronLeft />
        </button>

        <div className="mv-viewport">
          <div
            className="mv-track"
            style={{ transform: `translateX(-${index * (100 / visible)}%)` }}
          >
            {products.map((p) => (
              <div
                className="mv-item"
                key={p.id}
                style={{ flex: `0 0 ${100 / visible}%` }}
              >
                <div className="mv-img-box">
                  <img src={p.img} alt={p.title} />
                </div>

                <p className="mv-title mt-4 mb-1">{p.title}</p>
                <div className="mv-price">
                  {p.oldPrice && (
                    <span className="old-price me-2">{p.oldPrice}</span>
                  )}
                  <span>{p.price}</span>
                </div>

                {p.unavailable && (
                  <div className="d-flex justify-content-between align-items-center mt-2">
                    <span className="mv-unavailable">
                      <FaBan className="me-1" />
                      Unavailable
                    </span>
                    <span className="mv-actions">
                      <FaRegHeart className="me-1" />
                      <FaSearchPlus />
                    </span>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        <button className="mv-arrow right" onClick={next} aria-label="Next">
          <FiChevronRight />
        </button>
      </div>
    </div>
  );
}