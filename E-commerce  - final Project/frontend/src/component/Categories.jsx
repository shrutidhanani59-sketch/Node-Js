import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "./ui/Categories.css";

// Replace the image URLs with your own images
const blocks = [
  {
    img: "https://static.vecteezy.com/system/resources/thumbnails/050/092/792/small/a-professional-woman-stands-tall-in-formal-clothes-exuding-confidence-and-poise-in-a-bright-minimalist-setting-businesswoman-woman-in-formal-clothes-on-transparent-background-free-png.png",
    links: [
      "Clothing And Accessories",
      "Computers And Printers",
      "Food And Gift Baskets",
      "Furniture",
      "Gift Cards And Tickets",
      "Goods For Children",
      "Health And Beauty",
    ],
  },
  {
    img: "https://static.vecteezy.com/system/resources/thumbnails/054/634/818/small/a-laptop-computer-is-shown-on-a-transparent-background-free-png.png",
    links: [
      "Home And Decor",
      "Jewelry",
      "Office Products",
      "Pet Supplies",
      "Sale",
      "Sport And Fitness",
      "Clothing And Accessories",
    ],
  },
  {
    img: "https://tiimg.tistatic.com/fp/3/010/172/rocking-chair-849.jpg",
    links: [
      "Computers And Printers",
      "Furniture",
      "Goods For Children",
      "Home And Decor",
      "Office Products",
      "Sale",
      "Sport And Fitness",
    ],
  },
  {
    img: "https://divafitnessclub.in/wp-content/uploads/2025/08/workout-1.png",
    links: [
      "Food And Gift Baskets",
      "Furniture",
      "Gift Cards And Tickets",
      "Goods For Children",
      "Health And Beauty",
      "Home And Decor",
      "Jewelry",
    ],
  },
  {
    img: "https://images.stockcake.com/public/c/8/3/c833154a-32f0-421c-85ef-f568518a666d_large/colorful-makeup-palette-stockcake.jpg",
    links: [
      "Jewelry",
      "Office Products",
      "Pet Supplies",
      "Sale",
      "Sport And Fitness",
      "Clothing And Accessories",
      "Computer And Printers",
    ],
  },
  {
    img: "https://static.vecteezy.com/system/resources/thumbnails/075/197/796/small/festive-wrapped-gift-boxes-adorned-with-bright-celebration-bows-free-png.png",
    links: [
      "Sport And Fitness",
      "Pet Supplies",
      "Jewelry",
      "Health And Beauty",
      "Gift Cards And Tickets",
      "Food And Gift Baskets",
      "Clothing And Accessories",
    ],
  },
];

export default function CategoriesGrid() {
  return (
    <div className="container py-4">
      <div className="row g-4">
        {blocks.map((block, i) => (
          <div className="col-12 col-md-6" key={i}>
            <div className="d-flex cat-block">
              <img src={block.img} alt="" className="cat-img" />
              <div className="cat-links ps-3">
                <ul className="list-unstyled mb-2">
                  {block.links.map((name) => (
                    <li key={name}>
                      <a href="#" className="cat-link">
                        {name}
                      </a>
                    </li>
                  ))}
                </ul>
                <a href="#" className="see-all">
                  See All
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="text-center mt-5">
        <button className="btn btn-info text-white px-4 py-2 cat-btn">
          SEE ALL CATEGORIES
        </button>
      </div>
    </div>
  );
}