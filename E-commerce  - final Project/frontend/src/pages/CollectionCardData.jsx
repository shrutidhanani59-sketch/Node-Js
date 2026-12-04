
import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import {
  FaHeart,
  FaMinus,
  FaPlus,
  FaChevronLeft,
  FaChevronRight,
} from "react-icons/fa";

import "../component/ui/collectioncard.css";

const FALLBACK =
  "https://placehold.co/600x640/f5f5f5/999999?text=No+Image";

function ProductGallery({ images, title }) {
  const [active, setActive] = useState(0);

  useEffect(() => {
    setActive(0);
  }, [images]);

  return (
    <div className="product-gallery">
      <div className="d-flex gap-3">
        <div className="d-flex flex-column gap-2">
          {images.map((image, index) => (
            <button
              type="button"
              key={index}
              className={`thumb ${active === index ? "active" : ""}`}
              onClick={() => setActive(index)}
            >
              <img
                src={image}
                alt={`${title} ${index + 1}`}
                onError={(e) => {
                  e.currentTarget.onerror = null;
                  e.currentTarget.src = FALLBACK;
                }}
              />
            </button>
          ))}
        </div>

        <div className="main-image flex-grow-1">
          <img
            src={images[active] || FALLBACK}
            alt={title}
            onError={(e) => {
              e.currentTarget.onerror = null;
              e.currentTarget.src = FALLBACK;
            }}
          />
        </div>
      </div>
    </div>
  );
}

function ProductInfo({ product }) {
  const [qty, setQty] = useState(1);
  const [wished, setWished] = useState(false);

  return (
    <div className="product-info">
      <h1 className="product-title">{product.title}</h1>

      <ul className="meta list-unstyled">
        <li>
          <strong>Availability:</strong>{" "}
          <span className="in-stock">
            {product.availability ?? product.max ?? 10} items
          </span>
        </li>

        <li>
          <strong>SKU:</strong> {product.sku ?? product.id}
        </li>

        <li>
          <strong>Product type:</strong>{" "}
          {product.type ?? "General"}
        </li>

        <li>
          <strong>Vendor:</strong>{" "}
          {product.vendor ?? "Store"}
        </li>

        <li>
          <strong>Collections:</strong>{" "}
          {product.collections?.join(", ") ?? "Collection"}
        </li>
      </ul>

      <div className="d-flex align-items-center price-row">
        <span className="price">
          ${Number(product.price).toFixed(2)}
        </span>

        <span className="qty-label">Quantity:</span>

        <div className="qty d-flex align-items-center">
          <button
            type="button"
            onClick={() => setQty((q) => Math.max(1, q - 1))}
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
          />

          <button
            type="button"
            onClick={() => setQty((q) => q + 1)}
          >
            <FaPlus size={9} />
          </button>
        </div>
      </div>

      <div className="d-flex align-items-center cart-row">
        <button type="button" className="btn btn-add-cart">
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
    </div>
  );
}

function ProductTabs({ product }) {
  const [tab, setTab] = useState("description");

  return (
    <div className="product-tabs mt-5">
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
              {product.description ??
                `Discover ${product.title}. This product is available in our collection at an affordable price.`}
            </p>

            <p>
              Price: ${Number(product.price).toFixed(2)}
            </p>
          </div>
        ) : (
          <div className="description">
            <h2>Delivery Information</h2>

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

export default function ProductPage({ data = {} }) {
  const { id } = useParams();

  const allProducts = Array.isArray(data)
    ? data
    : Object.values(data).flat();

  const product = allProducts.find(
    (p) => String(p.id) === String(id)
  );

  if (!product) {
    return (
      <div className="container py-5 text-center">
        <h2>Product Not Found</h2>
        <Link to="/collection/clothing-and-accessories">
          Back to Collection
        </Link>
      </div>
    );
  }

  const images =
    product.images?.map((image) =>
      typeof image === "string" ? image : image.src
    ) ??
    [product.image || product.img || FALLBACK];

  return (
    <main className="container product-page py-4">
      <div className="row g-4">
        <div className="col-lg-7">
          <ProductGallery
            images={images}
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
