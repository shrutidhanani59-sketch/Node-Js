import React, { useState, useEffect } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";
import { FaShoppingCart, FaRegHeart, FaSearchPlus } from "react-icons/fa";
import "./ui/Deals.css";

// Replace the image URLs with your own product images
const products = [
  {
    id: 1,
    title: "Chef'n Buttercup Butter Maker",
    img: "https://png.pngtree.com/png-vector/20240528/ourmid/pngtree-single-asian-girl-in-formal-office-dress-business-professional-women-style-png-image_12502627.png",
    price: "$12.00 – $14.00",
    variant: false,
  },
  {
    id: 2,
    title: "Air Jordan Baby infant 3Pcs sets bodysuit layette",
    img: "https://img.magnific.com/free-photo/pink-handbags_1203-7829.jpg?semt=ais_hybrid&w=740&q=80",
    oldPrice: "$219.00",
    price: "$40.00",
    variant: false,
  },
  {
    id: 3,
    title: "5 Piece 5.5 9.75 Inches Nesting Mixing Bowl Set",
    img: "https://m.media-amazon.com/images/I/51SkFMWEgnL.jpg",
    price: "$10.00 – $14.00",
    variant: true,
  },
  {
    id: 4,
    title: "Alexander McQueen 344023BUK0O 2305",
    img: "https://media.istockphoto.com/id/505650897/photo/beautiful-young-woman-holding-blue-scarf-on-the-wind.jpg?s=612x612&w=0&k=20&c=s2_llYX1VE_oxDf144pIy-ZHSIvQEsZd2xDNGUevHA8=",
    price: "$299.00",
    variant: false,
  },
  {
    id: 5,
    title: "Product Five",
    img: "https://img.magnific.com/free-vector/realistic-vector-icon-illustration-red-satin-present-bow-silk-ribbon-gift-box-velvet-bow-ribbon_134830-2487.jpg?semt=ais_hybrid&w=740&q=80",
    price: "$25.00",
    variant: false,
  },
  {
    id: 6,
    title: "Product Six",
    img: "https://www.jaipurcraftonline.com/cdn/shop/files/71FGX-QKamL._SL1500.jpg?v=1711991126",
    price: "$18.00 – $22.00",
    variant: true,
  },
  {
    id: 7,
    title: "Product Seven",
    img: "https://rukmini1.flixcart.com/image/1500/1500/xif0q/wall-decoration/p/k/h/metal-wall-hanging-for-home-decoration-wall-decor-items-for-enriched-0-original-imah3bgs2d5s3u8b.jpeg?q=70",
    price: "$18.00 – $22.00",
    variant: true,
  },
  {
    id: 8,
    title: "Product Eight",
    img: "https://media.istockphoto.com/id/2185177891/photo/boho-inspired-modern-scandinavian-interior-with-wicker-furniture-and-green-plants.jpg?s=612x612&w=0&k=20&c=RHZfzPDq9RQ-vfFoKx3V5pbJGGHcKk8ovWnBxMXJC0I=",
    price: "$18.00 – $22.00",
    variant: true,
  },
  {
    id: 9,
    title: "Product Nine",
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTRqgHhz4md9Tk1P2RwDn9uUYelSWEXMfb0xZ_l1x1TTZpeAA6jQsc1n83O&s=10",
    price: "$18.00 – $22.00",
    variant: true,
  },
  {
    id: 10,
    title: "Product Ten",
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQlaLFYi2f4pXeOV1KrhUTRSZa_Omv69VeKwBrTDt5IyJtPcduidqqfKtg&s=10",
    price: "$18.00 – $22.00",
    variant: true,
  },
];

// How many cards are visible depending on screen width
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

export default function TodaysDeals() {
  const visible = useVisibleCount();
  const [index, setIndex] = useState(0);
  const maxIndex = Math.max(products.length - visible, 0);

  // keep index valid when screen size changes
  useEffect(() => {
    setIndex((i) => Math.min(i, maxIndex));
  }, [maxIndex]);

  // slide one card at a time (loops around)
  const next = () => setIndex((i) => (i >= maxIndex ? 0 : i + 1));
  const prev = () => setIndex((i) => (i <= 0 ? maxIndex : i - 1));

  return (
    <div className="container py-4">
      <h5 className="deals-heading text-center mb-4">TODAY'S DEALS</h5>

      <div className="deals-wrap position-relative">
        <button className="deals-arrow left" onClick={prev} aria-label="Previous">
          <FiChevronLeft />
        </button>

        <div className="deals-viewport">
          <div
            className="deals-track"
            style={{ transform: `translateX(-${index * (100 / visible)}%)` }}
          >
            {products.map((p) => (
              <div
                className="deals-item"
                key={p.id}
                style={{ flex: `0 0 ${100 / visible}%` }}
              >
                <div className="deal-card">
                  <div className="deal-img-box">
                    <img src={p.img} alt={p.title} />
                  </div>

                  <div className="pt-4">
                    <p className="deal-title mb-1" title={p.title}>
                      {p.title}
                    </p>
                    <div className="deal-price">
                      {p.oldPrice && (
                        <span className="old-price me-2">{p.oldPrice}</span>
                      )}
                      <span>{p.price}</span>
                    </div>

                    {p.variant && (
                      <div className="d-flex justify-content-between align-items-center mt-2">
                        <span className="choose-variant">
                          <FaShoppingCart className="me-2" />
                          Choose variant
                        </span>
                        <span className="deal-actions">
                          <FaRegHeart className="me-1" />
                          <FaSearchPlus />
                        </span>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <button className="deals-arrow right" onClick={next} aria-label="Next">
          <FiChevronRight />
        </button>
      </div>
    </div>
  );
}