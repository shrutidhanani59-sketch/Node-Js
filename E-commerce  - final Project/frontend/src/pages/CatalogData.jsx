
import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import {
  FaChevronUp,
  FaChevronDown,
  FaHeart,
  FaFacebookF,
  FaTwitter,
  FaGooglePlusG,
  FaPinterest,
  FaMinus,
  FaPlus,
  FaArrowLeft,
} from "react-icons/fa";

import "bootstrap/dist/css/bootstrap.min.css";
import "../component/ui/catalog.css";

import { PRODUCTS } from "./Catalog";

const FALLBACK =
  "https://placehold.co/600x640/f4f4f4/999999?text=No+Image";

const VISIBLE_THUMBS = 2;

/* Image fallback */
export function SafeImg({ image, alt, className }) {
  const src =
    typeof image === "string"
      ? image
      : image?.src || FALLBACK;

  const fallback =
    typeof image === "string"
      ? FALLBACK
      : image?.fallback || FALLBACK;

  return (
    <img
      src={src}
      alt={alt}
      className={className}
      onError={(e) => {
        e.currentTarget.onerror = null;
        e.currentTarget.src = fallback;
      }}
    />
  );
}

/* ---------------- Gallery ---------------- */
function ProductGallery({ images, title }) {
  const [active, setActive] = useState(0);
  const [start, setStart] = useState(0);

  const canUp = start > 0;
  const canDown = start + VISIBLE_THUMBS < images.length;

  const visible = images.slice(start, start + VISIBLE_THUMBS);

  return (
    <div className="d-flex gallery">
      <div className="thumbs d-flex flex-column align-items-center">
        <button
          type="button"
          className="thumb-arrow"
          disabled={!canUp}
          onClick={() => setStart((s) => Math.max(0, s - 1))}
          aria-label="Previous images"
        >
          <FaChevronUp size={10} />
        </button>

        <div className="thumb-list">
          {visible.map((img, i) => {
            const index = start + i;

            return (
              <button
                type="button"
                key={index}
                className={`thumb ${index === active ? "active" : ""}`}
                onClick={() => setActive(index)}
              >
                <SafeImg
                  image={img}
                  alt={`${title} thumbnail ${index + 1}`}
                />
              </button>
            );
          })}
        </div>

        <button
          type="button"
          className="thumb-arrow"
          disabled={!canDown}
          onClick={() =>
            setStart((s) =>
              Math.min(images.length - VISIBLE_THUMBS, s + 1)
            )
          }
          aria-label="Next images"
        >
          <FaChevronDown size={10} />
        </button>
      </div>

      <div className="main-image flex-grow-1">
        <SafeImg image={images[active]} alt={title} />
      </div>
    </div>
  );
}

/* ---------------- Product Info ---------------- */
function ProductInfo({ product }) {
  const [qty, setQty] = useState(1);
  const [wished, setWished] = useState(false);

  const available = product.stock > 0;

  return (
    <div className="product-info">
      <h1 className="product-title">{product.title}</h1>

      <ul className="meta list-unstyled">
        <li>
          <strong>Availability:</strong>{" "}
          {available ? (
            <span className="in-stock">{product.stock} items</span>
          ) : (
            <span className="out-stock">Unavailable</span>
          )}
        </li>

        <li>
          <strong>SKU:</strong> {product.sku}
        </li>

        <li>
          <strong>Barcode:</strong> {product.barcode}
        </li>

        <li>
          <strong>Collections:</strong>{" "}
          {product.collections.join(", ")}
        </li>

        <li>
          <strong>Product type:</strong> {product.type}
        </li>

        <li>
          <strong>Vendor:</strong> {product.vendor}
        </li>
      </ul>

      <div className="d-flex align-items-center price-row">
        <span className="price">
          ${product.price.toFixed(2)}
        </span>

        {product.old && (
          <del className="ms-2">
            ${Number(product.old).toFixed(2)}
          </del>
        )}

        {product.max && (
          <span className="ms-2">
            – ${Number(product.max).toFixed(2)}
          </span>
        )}

        <span className="qty-label ms-3">Quantity:</span>

        <div className="qty d-flex align-items-center">
          <button
            type="button"
            onClick={() => setQty((q) => Math.max(1, q - 1))}
            aria-label="Decrease quantity"
          >
            <FaMinus size={9} />
          </button>

          <input
            type="number"
            min="1"
            value={qty}
            onChange={(e) =>
              setQty(Math.max(1, Number(e.target.value) || 1))
            }
            aria-label="Quantity"
          />

          <button
            type="button"
            onClick={() => setQty((q) => q + 1)}
            aria-label="Increase quantity"
          >
            <FaPlus size={9} />
          </button>
        </div>
      </div>

      <div className="d-flex align-items-center cart-row">
        <button
          type="button"
          className="btn btn-add-cart"
          disabled={!available}
        >
          ADD TO CART
        </button>

        <button
          type="button"
          className={`btn-wishlist ${wished ? "wished" : ""}`}
          onClick={() => setWished((w) => !w)}
        >
          <FaHeart size={11} />
          <span>Add to the wishlist</span>
        </button>
      </div>

      <div className="socials d-flex">
        <a href="#facebook" aria-label="Facebook">
          <FaFacebookF size={13} />
        </a>
        <a href="#twitter" aria-label="Twitter">
          <FaTwitter size={13} />
        </a>
        <a href="#google" aria-label="Google Plus">
          <FaGooglePlusG size={16} />
        </a>
        <a href="#pinterest" aria-label="Pinterest">
          <FaPinterest size={14} />
        </a>
      </div>
    </div>
  );
}

/* ---------------- Description ---------------- */
function ProductTabs({ product }) {
  const [tab, setTab] = useState("description");

  return (
    <div className="product-tabs">
      <div className="tab-nav d-flex">
        <button
          type="button"
          className={`tab-btn ${
            tab === "description" ? "active" : ""
          }`}
          onClick={() => setTab("description")}
        >
          DESCRIPTION
        </button>

        <button
          type="button"
          className={`tab-btn ${
            tab === "delivery" ? "active" : ""
          }`}
          onClick={() => setTab("delivery")}
        >
          DELIVERY
        </button>
      </div>

      <div className="tab-content-area">
        {tab === "description" ? (
          <div className="description">
            <h2>{product.title}</h2>
            <p>
              {product.title} is available for ${product.price.toFixed(2)}.
              Find more product details in our catalog.
            </p>
          </div>
        ) : (
          <div className="description">
            <h2>Delivery information</h2>
            <p>
              Orders are processed within 1–2 business days.
              Standard delivery takes 3–7 business days.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

/* ---------------- Page ---------------- */
 function CatalogData() {
  const { id } = useParams();

  const selectedProduct = PRODUCTS.find(
    (p) => String(p.id) === String(id)
  );

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);

  if (!selectedProduct) {
    return (
      <div className="container text-center py-5">
        <h2>Product Not Found</h2>

        <Link to="/catalog" className="btn btn-primary mt-3">
          Back to Catalog
        </Link>
      </div>
    );
  }

  const product = {
    ...selectedProduct,

    title: selectedProduct.title,

    price: Number(selectedProduct.price) || 0,

    stock: selectedProduct.unavailable
      ? 0
      : selectedProduct.stock ?? 10,

    sku: String(selectedProduct.id),

    barcode: "—",

    type: selectedProduct.category || "General",

    vendor: "Catalog Store",

    collections: [
      selectedProduct.category || "Catalog",
    ],

    images: [
      {
        src: selectedProduct.img || FALLBACK,
        fallback: FALLBACK,
      },
    ],
  };

  return (
    <main className="container product-page">
      <Link to="/catalog" className="back-link">
        <FaArrowLeft size={11} /> Back to catalog
      </Link>

      <div className="row g-4" key={product.id}>
        <div className="col-lg-7">
          <ProductGallery
            images={product.images}
            title={product.title}
          />
        </div>

        <div className="col-lg-5">
          <ProductInfo product={product} />
        </div>
      </div>

      <div className="row">
        <div className="col-12">
          <ProductTabs product={product} />
        </div>
      </div>
    </main>
  );
}
export default CatalogData;