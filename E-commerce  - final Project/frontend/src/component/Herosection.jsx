import { useState, useEffect, useCallback } from "react";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";
import "./Slider.css";

// Replace the image paths with your own files (e.g. put them in /public/images)
const SLIDES = [
  {
    id: 1,
    title: "We Ship Over 45 Million Products Worldwide",
    buttonText: "Shop Now",
    link: "#collection",
    image: "/images/chair-1.jpg",
  },
  {
    id: 2,
    title: "Modern Furniture For Every Room",
    buttonText: "Shop Now",
    link: "#catalog",
    image: "/images/chair-2.jpg",
  },
  {
    id: 3,
    title: "Up To 50% Off In Our Winter Sale",
    buttonText: "Shop Now",
    link: "#sale",
    image: "/images/chair-3.jpg",
  },
];

const AUTOPLAY_MS = 5000;

export default function Slider() {
  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(false);

  const next = useCallback(
    () => setCurrent((c) => (c + 1) % SLIDES.length),
    []
  );
  const prev = useCallback(
    () => setCurrent((c) => (c - 1 + SLIDES.length) % SLIDES.length),
    []
  );

  // Autoplay
  useEffect(() => {
    if (paused) return;
    const timer = setInterval(next, AUTOPLAY_MS);
    return () => clearInterval(timer);
  }, [paused, next]);

  // Keyboard arrows
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "ArrowLeft") prev();
      if (e.key === "ArrowRight") next();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [next, prev]);

  return (
    <section className="container hero-wrap">
      <div
        className="hero-slider"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        aria-roledescription="carousel"
      >
        {SLIDES.map((slide, i) => (
          <div
            key={slide.id}
            className={`hero-slide ${i === current ? "active" : ""}`}
            aria-hidden={i !== current}
          >
            <div className="row g-0 h-100 align-items-center">
              <div className="col-12 col-lg-6 hero-content">
                <h2 className="hero-title">{slide.title}</h2>
                <a href={slide.link} className="btn hero-btn">
                  {slide.buttonText}
                </a>
              </div>

              <div className="col-12 col-lg-6 hero-image-col">
                <img
                  src={slide.image}
                  alt={slide.title}
                  className="hero-image"
                />
              </div>
            </div>
          </div>
        ))}

        <div className="hero-arrows">
          <button type="button" aria-label="Previous slide" onClick={prev}>
            <FaChevronLeft size={10} />
          </button>
          <button type="button" aria-label="Next slide" onClick={next}>
            <FaChevronRight size={10} />
          </button>
        </div>
      </div>
    </section>
  );
}