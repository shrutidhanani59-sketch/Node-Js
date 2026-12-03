import { useNavigate } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";
import "../component/ui/collection.css";

// Image is picked by title. `lock` keeps the same photo on every reload.
// To use your own photos, set image to e.g. "/images/furniture.jpg".
const img = (keywords, lock) =>
  `https://loremflickr.com/500/500/${keywords}?lock=${lock}`;

const FALLBACK = "https://placehold.co/500x500/f4f4f4/999999?text=No+Image";

const categories = [
  { title: "Clothing and Accessories", count: 10, image: img("fleece,pullover", 1) },
  { title: "Computers and Printers",   count: 10, image: img("laptop,printer", 2) },
  { title: "Food and Gift Baskets",    count: 9,  image: img("gift,basket,chocolate", 3) },
  { title: "Furniture",                count: 10, image: img("leather,handbag", 4) },
  { title: "Gift Cards and Tickets",   count: 10, image: img("fruit,giftbox", 5) },
  { title: "Goods for Children",       count: 10, image: img("baby,bodysuit", 6) },
  { title: "Health and Beauty",        count: 9,  image: img("baby,skincare", 7) },
  { title: "Home and Decor",           count: 10, image: img("homedecor", 8) },
  { title: "Jewelry",                  count: 10, image: img("cufflinks,jewelry", 9) },
  { title: "Office Products",          count: 9,  image: img("whiskey,bottle", 10) },
  { title: "Pet Supplies",             count: 9,  image: img("pet,supplies", 11) },
  { title: "Sale",                     count: 10, image: img("shopping,sale", 12) },
  { title: "Sport and Fitness",        count: 10, image: img("fitness,gym", 13) },
];

export default function Collection() {
  const navigate = useNavigate();

  const handleClick = (title) =>
    navigate(`/collection?category=${encodeURIComponent(title)}`);

  return (
    <div className="container py-4">
      <div className="row">
        {categories.map(({ title, count, image }) => (
          <div className="col-6 col-md-4 col-lg-3 mb-4" key={title}>
            <div
              className="category-card"
              role="button"
              tabIndex={0}
              onClick={() => handleClick(title)}
              onKeyDown={(e) =>
                (e.key === "Enter" || e.key === " ") && handleClick(title)
              }
            >
              <div className="category-img-wrap">
                <img
                  src={image}
                  alt={title}
                  loading="lazy"
                  onError={(e) => {
                    e.currentTarget.onerror = null;
                    e.currentTarget.src = FALLBACK;
                  }}
                />
              </div>
              <h6 className="category-title">{title}</h6>
              <small className="category-count">{count} products</small>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}