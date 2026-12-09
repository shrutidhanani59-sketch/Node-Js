import { useMemo, useState, useEffect } from "react";
import { Link, useParams } from "react-router-dom";

import "../component/ui/collection.css";
import axios from "axios";

const FALLBACK =
  "https://placehold.co/500x500/f4f4f4/999999?text=No+Image";

// const [data , setdata] = useState([]);
//      const Allproduct = () => {
  
//   const [product, setProduct] = useState();

//   const API = "http://localhost:3000/getproduct";

//   useEffect(() => {
//     async function getdata() {
//       try {
//         const response = await axios.get(API);

//         if (response.status === 200) {
//           setProduct(response.data.getproduct);
//         }
//       } catch (error) {
//         console.log("Product Error:", error);
//       }
//     }

//     getdata();
//   }, []);
// }
// Allproduct();

// const handelogic = ()=>{
//   const filterdata = alldata.filter((product)=>{
//     return product.category.categoryname = title;
//   });

// setdata(filterdata)
// }

// handelogic();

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
  { title: "Pet Supplies", slug: "pet-supplies" },
  { title: "Sale", slug: "sale" },
  { title: "Sport and Fitness", slug: "sport-and-fitness" },
];

const SIZES = ["XS", "S", "M", "L", "XL"];

const COLORS = [
  { name: "Black", hex: "#111111" },
  { name: "White", hex: "#ffffff" },
  { name: "Red", hex: "#d9534f" },
  { name: "Blue", hex: "#337ab7" },
  { name: "Green", hex: "#5cb85c" },
  { name: "Yellow", hex: "#f0ad4e" },
];

const money = (n) => `$${Number(n).toFixed(2)}`;

function Price({ p }) {
  return (
    <div className="cp-price">
      {p.oldPrice && (
        <del className="text-muted me-1">{money(p.oldPrice)}</del>
      )}

      {money(p.price)}

      {p.maxPrice && <> – {money(p.maxPrice)}</>}
    </div>
  );
}

function ProductCard({ p, list }) {
  return (
    <div
      className={
        list ? "col-12 mb-4" : "col-12 col-sm-6 col-lg-4 mb-4"
      }
    >
      <Link
        to={`/product/${p.id}`}
        className={`cp-product d-block text-decoration-none text-reset ${list ? "cp-product-list" : ""
          }`}
      >
       <div className="cp-banner mt-5">
  <img
    src="https://placehold.co/500x500/f4f4f4/999999?text=New+Collection"
    alt="New collection"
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

        <div className="cp-product-info">
          <div className="cp-product-name">{p.title}</div>

          <Price p={p} />

          {p.unavailable && (
            <small className="text-muted">Unavailable</small>
          )}
        </div>
      </Link>
    </div>
  );
}

export default function CollectionCard({ data }) {
  const { category } = useParams();

  const products = data?.[category] || [];

  const categoryTitle =
    CATEGORIES.find((c) => c.slug === category)?.title || "Collection";

  const sidebarProducts = products.slice(0, 3);

  const [view, setView] = useState("grid");
  const [sort, setSort] = useState("featured");
  const [perPage, setPerPage] = useState(9);
  const [page, setPage] = useState(1);
  const [size, setSize] = useState(null);
  const [color, setColor] = useState(null);

  useEffect(() => {
    setSize(null);
    setColor(null);
    setPage(1);
    window.scrollTo(0, 0);
  }, [category]);

  useEffect(() => {
    setPage(1);
  }, [sort, perPage, size, color]);

  const filtered = useMemo(() => {
    let list = products.filter(
      (p) =>
        (!size || (p.sizes || []).includes(size)) &&
        (!color || (p.colors || []).includes(color))
    );

    if (sort === "low") {
      list = [...list].sort((a, b) => a.price - b.price);
    }

    if (sort === "high") {
      list = [...list].sort((a, b) => b.price - a.price);
    }

    if (sort === "name") {
      list = [...list].sort((a, b) =>
        a.title.localeCompare(b.title)
      );
    }

    return list;
  }, [products, size, color, sort]);

  const totalPages = Math.max(
    1,
    Math.ceil(filtered.length / perPage)
  );

  const start = (page - 1) * perPage;

  const visible = filtered.slice(start, start + perPage);

  return (
    <div className="container py-4 cp">
      <div className="row">
        {/* SIDEBAR */}
        <aside className="col-lg-3 mb-4">
          <h6 className="cp-heading">COLLECTIONS</h6>

          <ul className="list-unstyled cp-cats">
            {CATEGORIES.map((c) => (
              <li key={c.slug}>
                <Link
                  to={`/collection/${c.slug}`}
                  className={c.slug === category ? "active" : ""}
                >
                  {c.title}
                </Link>
              </li>
            ))}
          </ul>

          {/* SIZE FILTER */}
          <h6 className="cp-heading mt-5">SIZE</h6>

          <div className="d-flex gap-2 flex-wrap">
            {SIZES.map((s) => (
              <button
                key={s}
                type="button"
                className={`cp-chip ${size === s ? "on" : ""}`}
                onClick={() => setSize(size === s ? null : s)}
              >
                {s}
              </button>
            ))}
          </div>

          {/* COLOR FILTER */}
          <h6 className="cp-heading mt-5">COLOR</h6>

          <div className="d-flex gap-2 flex-wrap">
            {COLORS.map((c) => (
              <button
                key={c.name}
                type="button"
                aria-label={c.name}
                title={c.name}
                className={`cp-swatch ${color === c.name ? "on" : ""
                  }`}
                style={{ background: c.hex }}
                onClick={() =>
                  setColor(color === c.name ? null : c.name)
                }
              />
            ))}
          </div>

          {/* BANNER */}
          <div className="cp-banner mt-5">
            <img
              src="https://loremflickr.com/500/500/yellow,highheels?lock=77"
              alt="New collection"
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

          {/* SIDEBAR PRODUCTS */}
          <h6 className="cp-heading mt-4">PRODUCTS</h6>

          {sidebarProducts.map((p) => (
            <div className="cp-mini" key={p.id}>
              <img
                src={p.image || FALLBACK}
                alt={p.title}
                onError={(e) => {
                  e.currentTarget.onerror = null;
                  e.currentTarget.src = FALLBACK;
                }}
              />

              <div>
                <div className="cp-mini-name">{p.title}</div>

                <Price p={p} />

                <Link
                  to={`/product/${p.id}`}
                  className="btn btn-sm cp-view"
                >
                  VIEW
                </Link>
              </div>
            </div>
          ))}
        </aside>

        {/* MAIN CONTENT */}
        <main className="col-lg-9">
          <h5 className="cp-title text-center text-uppercase">
            {categoryTitle}
          </h5>

          {/* TOOLBAR */}
          <div className="cp-toolbar">
            <div className="d-flex align-items-center gap-2 flex-wrap">
              <button
                type="button"
                className={`cp-view-btn ${view === "grid" ? "on" : ""
                  }`}
                onClick={() => setView("grid")}
                aria-label="Grid view"
              >
                <i className="bi bi-grid-3x3-gap-fill" />
              </button>

              <button
                type="button"
                className={`cp-view-btn ${view === "list" ? "on" : ""
                  }`}
                onClick={() => setView("list")}
                aria-label="List view"
              >
                <i className="bi bi-list-ul" />
              </button>

              <label className="ms-2 small text-muted">
                Sort by:
              </label>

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

          {/* PRODUCT GRID */}
          <div className="row">
            {visible.map((p) => (
              <ProductCard
                key={p.id}
                p={p}
                list={view === "list"}
              />
            ))}

            {visible.length === 0 && (
              <p className="text-center text-muted py-5">
                No products found.
              </p>
            )}
          </div>

          {/* PAGINATION */}
          <div className="cp-pager">
            <span>
              {filtered.length ? start + 1 : 0}
              {" - "}
              {start + visible.length}
              {" product(s) of "}
              {filtered.length}
            </span>

            <div className="d-flex gap-3 flex-wrap">
              <button
                type="button"
                disabled={page === 1}
                onClick={() => setPage(page - 1)}
              >
                ‹ Previous
              </button>

              {Array.from({ length: totalPages }, (_, i) => (
                <button
                  type="button"
                  key={i}
                  className={page === i + 1 ? "fw-bold" : ""}
                  onClick={() => setPage(i + 1)}
                >
                  {i + 1}
                </button>
              ))}

              <button
                type="button"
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