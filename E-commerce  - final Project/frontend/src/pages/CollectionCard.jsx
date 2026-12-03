// src/pages/CollectionCard.jsx
import { useMemo, useState, useEffect } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap-icons/font/bootstrap-icons.css"; // npm i bootstrap-icons
import "../component/ui/collection.css";

import { CATEGORIES, SIZES, COLORS, createSlug } from "../data/constants";

const FALLBACK = "https://placehold.co/500x500/f4f4f4/999999?text=No+Image";

const money = (n) => `$${Number(n).toFixed(2)}`;

function Price({ p }) {
  return (
    <div className="cp-price">
      {p.oldPrice && <del className="text-muted me-1">{money(p.oldPrice)}</del>}
      {money(p.price)}
      {p.maxPrice && <> – {money(p.maxPrice)}</>}
    </div>
  );
}

function ProductCard({ p, list, onOpen }) {
  return (
    <div className={list ? "col-12 mb-4" : "col-12 col-sm-6 col-lg-4 mb-4"}>
      <div
        className={`cp-product ${list ? "cp-product-list" : ""}`}
        role="button"
        tabIndex={0}
        onClick={() => onOpen(p.id)}
        onKeyDown={(e) => e.key === "Enter" && onOpen(p.id)}
      >
        <div className="cp-product-img">
          <img
            src={p.image}
            alt={p.title}
            loading="lazy"
            onError={(e) => {
              e.currentTarget.onerror = null;
              e.currentTarget.src = FALLBACK;
            }}
          />
        </div>

        <div className="cp-product-info">
          <div className="cp-product-name">{p.title}</div>
          <Price p={p} />
          {p.unavailable && <small className="text-muted">Unavailable</small>}
        </div>
      </div>
    </div>
  );
}

export default function CollectionCard({ data }) {
  const navigate = useNavigate();
  const { category } = useParams();

  const products = data?.[category] || [];

  const categoryTitle =
    CATEGORIES.find((c) => createSlug(c) === category) || "Collection";

  const sidebarProducts = products.slice(0, 3);

  const [view, setView] = useState("grid");
  const [sort, setSort] = useState("featured");
  const [perPage, setPerPage] = useState(9);
  const [page, setPage] = useState(1);
  const [size, setSize] = useState(null);
  const [color, setColor] = useState(null);

  // reset filters when the category changes
  useEffect(() => {
    setSize(null);
    setColor(null);
    window.scrollTo(0, 0);
  }, [category]);

  // go back to page 1 when something changes
  useEffect(() => {
    setPage(1);
  }, [category, sort, perPage, size, color]);

  const filtered = useMemo(() => {
    let list = products.filter(
      (p) =>
        (!size || (p.sizes || []).includes(size)) &&
        (!color || (p.colors || []).includes(color))
    );

    if (sort === "low") list = [...list].sort((a, b) => a.price - b.price);
    if (sort === "high") list = [...list].sort((a, b) => b.price - a.price);
    if (sort === "name")
      list = [...list].sort((a, b) => a.title.localeCompare(b.title));

    return list;
  }, [products, size, color, sort]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / perPage));
  const start = (page - 1) * perPage;
  const visible = filtered.slice(start, start + perPage);

  const openProduct = (id) => navigate(`/product/${id}`);

  return (
    <div className="container py-4 cp">
      <div className="row">
        {/* SIDEBAR */}
        <aside className="col-lg-3 mb-4">
          <h6 className="cp-heading">COLLECTIONS</h6>

          <ul className="list-unstyled cp-cats">
            {CATEGORIES.map((c) => (
              <li key={c}>
                <Link
                  to={`/collection/${createSlug(c)}`}
                  className={createSlug(c) === category ? "active" : ""}
                >
                  {c}
                </Link>
              </li>
            ))}
          </ul>

          <h6 className="cp-heading mt-5">SIZE</h6>
          <div className="d-flex gap-2 flex-wrap">
            {SIZES.map((s) => (
              <button
                key={s}
                className={`cp-chip ${size === s ? "on" : ""}`}
                onClick={() => setSize(size === s ? null : s)}
              >
                {s}
              </button>
            ))}
          </div>

          <h6 className="cp-heading mt-5">COLOR</h6>
          <div className="d-flex gap-2 flex-wrap">
            {COLORS.map((c) => (
              <button
                key={c.name}
                aria-label={c.name}
                title={c.name}
                className={`cp-swatch ${color === c.name ? "on" : ""}`}
                style={{ background: c.hex }}
                onClick={() => setColor(color === c.name ? null : c.name)}
              />
            ))}
          </div>

          <div className="cp-banner mt-5">
            <img
              src="https://loremflickr.com/500/500/yellow,highheels?lock=77"
              alt="New collection of fashion clothes"
              onError={(e) => {
                e.currentTarget.onerror = null;
                e.currentTarget.src = FALLBACK;
              }}
            />
            <span>
              NEW COLLECTION
              <br />
              OF FASHION CLOTHES
            </span>
          </div>

          <h6 className="cp-heading mt-4">PRODUCTS</h6>
          {sidebarProducts.map((p) => (
            <div className="cp-mini" key={p.id}>
              <img
                src={p.image}
                alt={p.title}
                onError={(e) => {
                  e.currentTarget.onerror = null;
                  e.currentTarget.src = FALLBACK;
                }}
              />
              <div>
                <div className="cp-mini-name">{p.title}</div>
                <Price p={p} />
                <button
                  className="btn btn-sm cp-view"
                  onClick={() => openProduct(p.id)}
                >
                  VIEW
                </button>
              </div>
            </div>
          ))}
        </aside>

        {/* MAIN */}
        <main className="col-lg-9">
          <h5 className="cp-title text-center text-uppercase">
            {categoryTitle}
          </h5>

          <div className="cp-toolbar">
            <div className="d-flex align-items-center gap-2 flex-wrap">
              <button
                className={`cp-view-btn ${view === "grid" ? "on" : ""}`}
                onClick={() => setView("grid")}
                aria-label="Grid view"
              >
                <i className="bi bi-grid-3x3-gap-fill" />
              </button>

              <button
                className={`cp-view-btn ${view === "list" ? "on" : ""}`}
                onClick={() => setView("list")}
                aria-label="List view"
              >
                <i className="bi bi-list-ul" />
              </button>

              <label className="ms-2 small text-muted">Sort by:</label>
              <select
                className="form-select form-select-sm w-auto"
                value={sort}
                onChange={(e) => setSort(e.target.value)}
              >
                <option value="featured">Featured</option>
                <option value="low">Price: Low to High</option>
                <option value="high">Price: High to Low</option>
                <option value="name">Name: A-Z</option>
              </select>
            </div>

            <div className="d-flex align-items-center gap-2 small flex-wrap">
              <span>{filtered.length} items</span>

              <label className="ms-2 text-muted">Show:</label>
              <select
                className="form-select form-select-sm w-auto"
                value={perPage}
                onChange={(e) => setPerPage(Number(e.target.value))}
              >
                <option value={9}>9</option>
                <option value={12}>12</option>
                <option value={18}>18</option>
              </select>
            </div>
          </div>

          <div className="row">
            {visible.map((p) => (
              <ProductCard
                key={p.id}
                p={p}
                list={view === "list"}
                onOpen={openProduct}
              />
            ))}

            {visible.length === 0 && (
              <p className="text-center text-muted py-5">No products found.</p>
            )}
          </div>

          <div className="cp-pager">
            <span>
              {filtered.length ? start + 1 : 0}
              {" - "}
              {start + visible.length}
              {" product(s) of "}
              {filtered.length}
            </span>

            <div className="d-flex gap-3 flex-wrap">
              <button disabled={page === 1} onClick={() => setPage(page - 1)}>
                ‹ Previous
              </button>

              {Array.from({ length: totalPages }, (_, i) => (
                <button
                  key={i}
                  className={page === i + 1 ? "fw-bold" : ""}
                  onClick={() => setPage(i + 1)}
                >
                  {i + 1}
                </button>
              ))}

              <button
                disabled={page === totalPages}
                onClick={() => setPage(page + 1)}
              >
                Next ›
              </button>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}