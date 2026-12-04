import { useMemo, useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { BsGridFill, BsListUl } from "react-icons/bs";
import { FaRegHeart, FaHeart, FaSearchPlus, FaBan, FaTimes } from "react-icons/fa";
import "bootstrap/dist/css/bootstrap.min.css";
import "../component/ui/catalog.css";

const FALLBACK = "https://placehold.co/500x500/f4f4f4/999999?text=No+Image";
const img = (k, lock) => `https://loremflickr.com/500/500/${k}?lock=${lock}`;

const CATEGORIES = [
  { title: "Clothing and Accessories", slug: "clothing-and-accessories" },
  { title: "Computers and Printers", slug: "computers-and-printers" },
  { title: "Food and Gift Baskets", slug: "food-and-gift-baskets" },
  { title: "Furniture", slug: "furniture" },
  { title: "Gift Cards and Tickets", slug: "gift-cards-and-tickets" },
  { title: "Goods for Children", slug: "goods-for-children" },
  { title: "Health and Beauty", slug: "health-and-beauty" },
  { title: "Home and Decor", slug: "home-and-decor" },
  { title: "Jewelry", slug: "jewelry" },
  { title: "Office Products", slug: "office-products" },
];

const SIZES = ["L", "XL", "XXL"];

const COLORS = [
  { name: "Black", hex: "#000000" },
  { name: "Red", hex: "#e05252" },
  { name: "Green", hex: "#1f9a1f" },
  { name: "Beige", hex: "#eadfc8" },
  { name: "Blue", hex: "#4455d6" },
];

export const PRODUCTS = [
  { id: 1, title: "1 Pair Mens Silver Oval Wedding Cufflinks Groom...", price: 7, max: 10, sizes: ["L"], colors: ["Black"], img:"https://images.meesho.com/images/products/1054246303/dnj0r_512.webp?width=512" },
  { id: 2, title: "2.5 inch HD Car LED IR Vehicle DVR Road Dash Vi...", price: 13, sizes: ["XL"], colors: ["Black"], img:"https://images.meesho.com/images/products/1054246303/dnj0r_512.webp?width=512" },
  { id: 3, title: "5 Piece 5.5 9.75 Inches Nesting Mixing Bowl Set", price: 10, max: 14, sizes: ["L", "XL"], colors: ["Beige"], img:"https://images.meesho.com/images/products/1054246303/dnj0r_512.webp?width=512" },
  { id: 4, title: "Air Jordan Baby infant 3Pcs sets bodysuit layet...", price: 40, old: 219, sizes: ["L"], colors: ["Black"], img:"https://images.meesho.com/images/products/1054246303/dnj0r_512.webp?width=512"},
  { id: 5, title: "Alexander McQueen 344023BUK0O 2305", price: 299, sizes: ["XL", "XXL"], colors: ["Beige", "Red"],  img:"https://images.meesho.com/images/products/1054246303/dnj0r_512.webp?width=512" },
  { id: 6, title: "Alka seltzer Original Effervescent Tablets 72 C...", price: 6, max: 9, sizes: ["L"], colors: ["Blue"], img:"https://images.meesho.com/images/products/1054246303/dnj0r_512.webp?width=512" },
  { id: 7, title: "Anne Klein Women's Cap Sleeve Asymmetrical Neck...", price: 129, sizes: ["L", "XL"], colors: ["Beige"], img:"https://images.meesho.com/images/products/1054246303/dnj0r_512.webp?width=512" },
  { id: 8, title: "Antica Formula Carpano Vermouth 1L", price: 12, max: 14, sizes: ["XL"], colors: ["Red"], img:"https://images.meesho.com/images/products/1054246303/dnj0r_512.webp?width=512" },
  { id: 9, title: "Burt's Bees Baby Bee Getting Started Gift Set", price: 12, unavailable: true, sizes: ["L"], colors: ["Beige"], img:"https://images.meesho.com/images/products/1054246303/dnj0r_512.webp?width=512" },
  { id: 10, title: "Classic Leather Wallet for Men", price: 25, old: 40, sizes: ["L"], colors: ["Black"], img:"https://images.meesho.com/images/products/1054246303/dnj0r_512.webp?width=512" },
  { id: 11, title: "Ceramic Table Lamp with Linen Shade", price: 45, sizes: ["XL"], colors: ["Beige"], img:"https://images.meesho.com/images/products/1054246303/dnj0r_512.webp?width=512" },
  { id: 12, title: "Wireless Bluetooth Over-Ear Headphones", price: 59, max: 79, sizes: ["XL"], colors: ["Black", "Blue"], img:"https://images.meesho.com/images/products/1054246303/dnj0r_512.webp?width=512" },
  { id: 13, title: "Women's Running Sneakers Lightweight", price: 35, sizes: ["L", "XL", "XXL"], colors: ["Red", "Blue"], img:"https://images.meesho.com/images/products/1054246303/dnj0r_512.webp?width=512" },
  { id: 14, title: "Organic Cotton Baby Blanket", price: 18, sizes: ["L"], colors: ["Green"], img:"https://images.meesho.com/images/products/1054246303/dnj0r_512.webp?width=512" },
  { id: 15, title: "Stainless Steel Water Bottle 750ml", price: 15, max: 20, sizes: ["XL"], colors: ["Green", "Black"], img:"https://images.meesho.com/images/products/1054246303/dnj0r_512.webp?width=512" },
  { id: 16, title: "Gold Plated Pendant Necklace", price: 22, old: 35, sizes: ["L"], colors: ["Beige"], img:"https://images.meesho.com/images/products/1054246303/dnj0r_512.webp?width=512" },
  { id: 17, title: "Dog Chew Toy Set 6 Pieces", price: 9, sizes: ["XXL"], colors: ["Red", "Green"],img:"https://images.meesho.com/images/products/1054246303/dnj0r_512.webp?width=512" },
  { id: 18, title: "Yoga Mat Non-Slip 6mm", price: 20, max: 28, sizes: ["XXL"], colors: ["Blue", "Green"], img:"https://images.meesho.com/images/products/1054246303/dnj0r_512.webp?width=512" },
];

const money = (n) => `$${Number(n).toFixed(2)}`;

function Price({ p }) {
  return (
    <div className="pr-price">
      {p.old && <del className="me-1">{money(p.old)}</del>}
      {money(p.price)}
      {p.max && <> – {money(p.max)}</>}
    </div>
  );
}

export default function Products() {
  const [view, setView] = useState("grid");
  const [sort, setSort] = useState("featured");
  const [perPage, setPerPage] = useState(9);
  const [page, setPage] = useState(1);
  const [size, setSize] = useState(null);
  const [color, setColor] = useState(null);
  const [wish, setWish] = useState([]);
  const [quick, setQuick] = useState(null);

  // filter / sort / perPage badle to page 1 par
  useEffect(() => setPage(1), [sort, perPage, size, color]);

  // Esc thi quick view band
  useEffect(() => {
    if (!quick) return;
    const onKey = (e) => e.key === "Escape" && setQuick(null);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [quick]);

  const filtered = useMemo(() => {
    let list = PRODUCTS.filter(
      (p) => (!size || p.sizes.includes(size)) && (!color || p.colors.includes(color))
    );
    if (sort === "low") list = [...list].sort((a, b) => a.price - b.price);
    if (sort === "high") list = [...list].sort((a, b) => b.price - a.price);
    if (sort === "name") list = [...list].sort((a, b) => a.title.localeCompare(b.title));
    return list;
  }, [size, color, sort]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / perPage));
  const start = (page - 1) * perPage;
  const visible = filtered.slice(start, start + perPage);

  // ---------- click events ----------
  const toggleWish = (e, id) => {
    e.preventDefault();
    e.stopPropagation();
    setWish((w) => (w.includes(id) ? w.filter((x) => x !== id) : [...w, id]));
  };

  const openQuick = (e, p) => {
    e.preventDefault();
    e.stopPropagation();
    setQuick(p);
  };

  const goPage = (n) => {
    setPage(n);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const onImgError = (e) => {
    e.currentTarget.onerror = null;
    e.currentTarget.src = FALLBACK;
  };

  return (
    <div className="container py-4 pr">
      <div className="row">
        {/* ================= SIDEBAR ================= */}
        <aside className="col-lg-3 mb-4">
          <h6 className="pr-heading">Collections</h6>
          <ul className="list-unstyled pr-cats">
            {CATEGORIES.map((c) => (
              <li key={c.slug}>
                <Link to={`/collection/${c.slug}`}>{c.title}</Link>
              </li>
            ))}
          </ul>

          <h6 className="pr-heading mt-5">Size</h6>
          <div className="d-flex gap-2 flex-wrap">
            {SIZES.map((s) => (
              <button
                key={s}
                type="button"
                className={`pr-chip ${size === s ? "on" : ""}`}
                onClick={() => setSize(size === s ? null : s)}
              >
                {s}
              </button>
            ))}
          </div>

          <h6 className="pr-heading mt-5">Color</h6>
          <div className="d-flex gap-2 flex-wrap">
            {COLORS.map((c) => (
              <button
                key={c.name}
                type="button"
                title={c.name}
                aria-label={c.name}
                className={`pr-swatch ${color === c.name ? "on" : ""}`}
                style={{ background: c.hex }}
                onClick={() => setColor(color === c.name ? null : c.name)}
              />
            ))}
          </div>

          <Link to="/collection/clothing-and-accessories" className="pr-banner d-block mt-5">
            <img src={img("yellow,highheels", 77)} alt="New collection" onError={onImgError} />
            <span>
              NEW COLLECTION
              <br />
              OF FASHION CLOTHES
            </span>
          </Link>

          <h6 className="pr-heading mt-4">Products</h6>
          {PRODUCTS.slice(3, 6).concat(PRODUCTS.slice(0, 1)).slice(0, 3).map((p) => (
            <div className="pr-mini" key={p.id}>
              <img src={p.img} alt={p.title} onError={onImgError} />
              <div>
                <div className="pr-mini-name">{p.title}</div>
                <div className="pr-mini-price">
                  {money(p.price)} {p.old && <del>{money(p.old)}</del>}
                </div>
                <Link to={`/catalog/product/${p.id}`} className="pr-view">
                  View
                </Link>
              </div>
            </div>
          ))}
        </aside>

        {/* ================= MAIN ================= */}
        <main className="col-lg-9">
          <h6 className="pr-title text-center text-uppercase">Products</h6>

          <div className="pr-toolbar">
            <div className="d-flex align-items-center gap-2 flex-wrap">
              <button
                type="button"
                className={`pr-view-btn ${view === "grid" ? "on" : ""}`}
                onClick={() => setView("grid")}
                aria-label="Grid view"
              >
                <BsGridFill />
              </button>
              <button
                type="button"
                className={`pr-view-btn ${view === "list" ? "on" : ""}`}
                onClick={() => setView("list")}
                aria-label="List view"
              >
                <BsListUl />
              </button>

              <label className="ms-2 pr-small text-muted">Sort by:</label>
              <select
                className="form-select form-select-sm w-auto pr-select"
                value={sort}
                onChange={(e) => setSort(e.target.value)}
              >
                <option value="featured">Featured</option>
                <option value="low">Price: Low to High</option>
                <option value="high">Price: High to Low</option>
                <option value="name">Name: A-Z</option>
              </select>
            </div>

            <div className="d-flex align-items-center gap-2 pr-small">
              <span>{filtered.length} items</span>
              <label className="ms-2 text-muted">Show:</label>
              <select
                className="form-select form-select-sm w-auto pr-select"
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
              <div className={view === "list" ? "col-12 mb-4" : "col-12 col-sm-6 col-lg-4 mb-4"} key={p.id}>
                <Link
                  to={`/catalog/product/${p.id}`}
                  className={`pr-card d-block ${view === "list" ? "pr-card-list" : ""}`}
                >
                  <div className="pr-img">
                    <img src={p.img} alt={p.title} loading="lazy" onError={onImgError} />
                  </div>

                  <div className="pr-info">
                    <div className="pr-name">{p.title}</div>
                    <Price p={p} />

                    <div className="pr-foot">
                      {p.unavailable ? (
                        <span className="pr-unavail">
                          <FaBan className="me-1" />
                          Unavailable
                        </span>
                      ) : (
                        <span />
                      )}

                      <span className="pr-actions">
                        <button
                          type="button"
                          aria-label="Add to wishlist"
                          className={wish.includes(p.id) ? "liked" : ""}
                          onClick={(e) => toggleWish(e, p.id)}
                        >
                          {wish.includes(p.id) ? <FaHeart /> : <FaRegHeart />}
                        </button>
                        <button type="button" aria-label="Quick view" onClick={(e) => openQuick(e, p)}>
                          <FaSearchPlus />
                        </button>
                      </span>
                    </div>
                  </div>
                </Link>
              </div>
            ))}

            {visible.length === 0 && (
              <p className="text-center text-muted py-5">No products found.</p>
            )}
          </div>

          {/* PAGINATION */}
          <div className="pr-pager">
            <span>
              {filtered.length ? start + 1 : 0} - {start + visible.length} product(s) of {filtered.length}
            </span>

            <div className="d-flex gap-3 flex-wrap">
              <button type="button" disabled={page === 1} onClick={() => goPage(page - 1)}>
                ‹ Previous
              </button>
              {Array.from({ length: totalPages }, (_, i) => (
                <button
                  key={i}
                  type="button"
                  className={page === i + 1 ? "fw-bold" : ""}
                  onClick={() => goPage(i + 1)}
                >
                  {i + 1}
                </button>
              ))}
              <button type="button" disabled={page === totalPages} onClick={() => goPage(page + 1)}>
                Next ›
              </button>
            </div>
          </div>
        </main>
      </div>

      {/* QUICK VIEW MODAL */}
      {quick && (
        <>
          <div className="modal-backdrop fade show" onClick={() => setQuick(null)} />
          <div className="modal fade show d-block" tabIndex={-1} onClick={() => setQuick(null)}>
            <div className="modal-dialog modal-dialog-centered" onClick={(e) => e.stopPropagation()}>
              <div className="modal-content pr-modal">
                <button type="button" className="pr-modal-close" aria-label="Close" onClick={() => setQuick(null)}>
                  <FaTimes />
                </button>
                <img src={quick.img} alt={quick.title} onError={onImgError} />
                <div className="p-3">
                  <h6>{quick.title}</h6>
                  <Price p={quick} />
                  <Link to={`/catalog/product/${quick.id}`} className="pr-view d-inline-block mt-2">
                    View product
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
}