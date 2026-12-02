import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "./ui/Gift.css";

// Stand-in photos (random). Replace each `img` with your own image.
const tiles = [
  {
    id: "beauty",
    title: "Beauty Must-Haves",
    img: "https://picsum.photos/seed/beauty/820/606",
    className: "tile-beauty",
  },
  {
    id: "summer",
    title: "Trendy Summer",
    img: "https://picsum.photos/seed/summer/604/606",
    className: "tile-summer",
  },
  {
    id: "electronics",
    title: "Top Electronics Deals Picks",
    img: "https://picsum.photos/seed/electronics/1472/604",
    className: "tile-electronics",
  },
  {
    id: "baby",
    title: "50% Off Select Baby Clothing",
    img: "https://picsum.photos/seed/baby/1038/1260",
    className: "tile-baby",
    dark: true,
  },
];

export default function PerfectGift() {
  return (
    <div className="container py-4">
      <h6 className="gift-heading text-center mb-4">FIND THE PERFECT GIFT</h6>

      <div className="gift-grid">
        {tiles.map((t) => (
          <a
            href="#"
            key={t.id}
            className={`gift-tile ${t.className}`}
            style={{ backgroundImage: `url(${t.img})` }}
          >
            <span className={`gift-label ${t.dark ? "dark" : ""}`}>
              {t.title}
            </span>
          </a>
        ))}
      </div>
    </div>
  );
}