import { useState } from "react";
import { Link } from "react-router-dom";
import { FaTag } from "react-icons/fa";
import "bootstrap/dist/css/bootstrap.min.css";
import "../component/ui/blog.css";

const img = (keywords, lock) =>
  `https://loremflickr.com/500/500/${keywords}?lock=${lock}`;

const FALLBACK = "https://placehold.co/500x500/f4f4f4/999999?text=No+Image";

const CATEGORIES = [
  "Food and Gift Baskets",
  "Furniture",
  "Gift Cards and Tickets",
  "Goods for Children",
  "Health and Beauty",
  "Home and Decor",
  "Jewelry",
  "Computers and Printers",
  "Office Products",
  "Pet Supplies",
];

const TAGS = [
  "Accessories", "Clothing", "Computers", "Food", "Furniture", "Gift Baskets",
  "Health and Beauty", "Home and Decor", "Jewelry", "Office Products",
  "Pet Supplies", "Sport and Fitness",
];

const POSTS = [
  {
    id: 1,
    title: "Improve your business and save your time for being w...",
    text: "Thanks to an English entrepreneur Michael Aldrich who invented online shopping in 1979, you don't necessarily have to do it. Now shopping online is easier than ever - you sit back, relax, pick the items you like and order them. Let's see on which exactly products you can save your money: electronics, movies, books, furniture, auto & home improvement, pharmacy, crafts. Also you save on food, pet products, toys, games and party supplies. Apart from that, you can pay less...",
    date: "May 09, 2019",
    comments: 0,
    category: "Health and Beauty",
    tags: ["Health and Beauty", "Accessories"],
     img : "https://m.media-amazon.com/images/I/61ml4YiqfVL._AC_UF350,350_QL80_.jpg",
  },
  {
    id: 2,
    title: "We are glad you have chosen our Wholesale Store to f...",
    text: "What can be more convenient than having all the assortment of any-type-of-products in one place? When you don't have to dash to different shops looking for a specific brand, whether it is a bathroom cleaner or an activity tracker. All-in-one-shop, this is a way to save your time and money. Although you must already have an objection to it: what about those hour-length lines when you've bought household stuff for 2 months in advance, saved money, but still waste time...",
    date: "May 09, 2019",
    comments: 2,
    category: "Computers and Printers",
    tags: ["Computers", "Office Products"],
       img : "https://m.media-amazon.com/images/I/61ml4YiqfVL._AC_UF350,350_QL80_.jpg",
  },
  {
    id: 3,
    title: "All-in-one-shop, this is a way to save your time and...",
    text: "Now shopping online is easier than ever - you sit back, relax, pick the items you like and order them What can be more convenient than having all the assortment of any-type-of-products in one place? When you don't have to dash to different shops looking for a specific brand, whether it is a bathroom cleaner or an activity tracker. All-in-one-shop, this is a way to save your time and money. Although you must already have an objection to it: what...",
    date: "May 09, 2019",
    comments: 0,
    category: "Furniture",
    tags: ["Furniture", "Home and Decor"],
     img : "https://m.media-amazon.com/images/I/61ml4YiqfVL._AC_UF350,350_QL80_.jpg",
  },
];

export default function Blog() {
  const [activeCat, setActiveCat] = useState(null);
  const [activeTag, setActiveTag] = useState(null);

  // ---------- click events ----------
  const handleCategory = (c) => {
    setActiveTag(null);
    setActiveCat(activeCat === c ? null : c); // bija click par filter hatse
  };

  const handleTag = (t) => {
    setActiveCat(null);
    setActiveTag(activeTag === t ? null : t);
  };

  const clearFilter = () => {
    setActiveCat(null);
    setActiveTag(null);
  };

  const visiblePosts = POSTS.filter(
    (p) =>
      (!activeCat || p.category === activeCat) &&
      (!activeTag || p.tags.includes(activeTag))
  );

  return (
    <div className="container py-4 blog">
      <div className="row">
        {/* ================= SIDEBAR ================= */}
        <aside className="col-lg-3 mb-4">
          <h6 className="blog-heading">Categories</h6>
          <ul className="list-unstyled blog-cats">
            {CATEGORIES.map((c) => (
              <li key={c}>
                <button
                  type="button"
                  className={activeCat === c ? "active" : ""}
                  onClick={() => handleCategory(c)}
                >
                  {c}
                </button>
              </li>
            ))}
          </ul>

          <h6 className="blog-heading mt-5 pt-4">Blog Comments</h6>
          <p className="small text-muted">No comments yet.</p>

          <h6 className="blog-heading mt-5 pt-4">Blog Tags</h6>
          <div className="d-flex flex-wrap gap-2 blog-tags">
            {TAGS.map((t) => (
              <button
                key={t}
                type="button"
                className={activeTag === t ? "active" : ""}
                onClick={() => handleTag(t)}
              >
                <FaTag className="me-1" />
                {t}
              </button>
            ))}
          </div>
        </aside>

        {/* ================= POSTS ================= */}
        <main className="col-lg-9">
          {(activeCat || activeTag) && (
            <div className="blog-filter mb-3">
              Showing: <strong>{activeCat || activeTag}</strong>
              <button type="button" className="ms-3" onClick={clearFilter}>
                Clear
              </button>
            </div>
          )}

          {visiblePosts.map((p) => (
            <article className="row blog-post mb-4" key={p.id}>
              <div className="col-md-4 mb-3 mb-md-0">
                <Link to={`/blog/${p.id}`} className="blog-img d-block">
                  <img
                    src={p.img}
                    alt={p.title}
                    loading="lazy"
                    onError={(e) => {
                      e.currentTarget.onerror = null;
                      e.currentTarget.src = FALLBACK;
                    }}
                  />
                </Link>
              </div>

              <div className="col-md-8">
                <h5 className="blog-post-title">
                  <Link to={`/blog/${p.id}`}>{p.title}</Link>
                </h5>
                <p className="blog-post-text">{p.text}</p>

                <div className="blog-meta">
                  <span className="blog-date">{p.date}</span>
                  <Link to={`/blog/${p.id}#comments`} className="blog-comments">
                    {p.comments} comments
                  </Link>
                </div>

                <Link to={`/blog/${p.id}`} className="blog-btn">
                  Read more
                </Link>
              </div>
            </article>
          ))}

          {visiblePosts.length === 0 && (
            <p className="text-center text-muted py-5">No posts found.</p>
          )}
        </main>
      </div>
    </div>
  );
}