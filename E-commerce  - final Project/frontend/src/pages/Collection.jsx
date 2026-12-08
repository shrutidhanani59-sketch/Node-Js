
import { Link } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";
import "../component/ui/collection.css";
import { useEffect , useState } from "react";
import axios from "axios"

const FALLBACK = "https://placehold.co/500x500/f4f4f4/999999?text=No+Image";

// const categories = [
//   {
//     categoryname: "Clothing and Accessories",
//     discription: "clothing-and-accessories",
//     count: 10,
//     imgurl: "https://images.meesho.com/images/products/759034436/z05we_512.webp?width=512"
//   },
//   {
//     title: "Computers and Printers",
//     slug: "computers-and-printers",
//     count: 10,
//     img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTmCDIz0wrNMpDB0U3xZNmFC7gnxZTONl1uReCfx0A7Fvoy90xDePNgMV4&s=10"
//   },
//   {
//     title: "Food and Gift Baskets",
//     slug: "food-and-gift-baskets",
//     count: 9,
//     img: "https://images.unsplash.com/photo-1549465220-1a8b9238cd48?w=500"
//   },
//   {
//     title: "Furniture",
//     slug: "furniture",
//     count: 10,
//     img: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=500"
//   },
//   {
//     title: "Gift Cards and Tickets",
//     slug: "gift-cards-and-tickets",
//     count: 10,
//     img: "https://images.unsplash.com/photo-1512909006721-3d6018887383?w=500"
//   },
//   {
//     title: "Goods for Children",
//     slug: "goods-for-children",
//     count: 10,
//     img: "https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?w=500"
//   },
//   {
//     title: "Health and Beauty",
//     slug: "health-and-beauty",
//     count: 9,
//     img: "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=500"
//   },
//   {
//     title: "Home and Decor",
//     slug: "home-and-decor",
//     count: 10,
//     img: "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=500"
//   },
//   {
//     title: "Jewelry",
//     slug: "jewelry",
//     count: 10,
//     img: "https://images.unsplash.com/photo-1611652022419-a9419f74343d?w=500"
//   },
//   {
//     title: "Office Products",
//     slug: "office-products",
//     count: 9,
//     img: "https://images.unsplash.com/photo-1499951360447-b19be8fe80f5?w=500"
//   },
//   {
//     title: "Pet Supplies",
//     slug: "pet-supplies",
//     count: 9,
//     img: "https://images.unsplash.com/photo-1450778869180-41d0601e046e?w=500"
//   },
//   {
//     title: "Sale",
//     slug: "sale",
//     count: 10,
//     img: "https://images.unsplash.com/photo-1607082349566-187342175e2f?w=500"
//   },
//   {
//     title: "Sport and Fitness",
//     slug: "sport-and-fitness",
//     count: 10,
//     img: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=500"
//   }
// ];

export default function Collection() {

  const [categories , setCategories] = useState([]);
    const API = "http://localhost:3000/allcategory";
  
    useEffect(()=>{
      async function getdata(){
       const response =  await axios.get(API);
  
       if(response.status ==200)
       {
        setCategories(response.data.category);
       }else{
        console.log();
       }
       
      }
      getdata();
    },[])
  return (
    <div className="container py-4">
      <div className="row">
        {categories.map((item, index) => (
  <div
    className="col-6 col-md-4 col-lg-3 mb-4"
    key={item.discription || item.slug || index}
  >
    <Link
      to={`/collection/${item.discription || item.slug}`}
      className="category-card d-block text-decoration-none text-reset"
    >
      <div className="category-img-wrap">
        <img
          src={item.imgurl || item.img}
          alt={item.categoryname || item.title}
          loading="lazy"
          onError={(e) => {
            e.currentTarget.onerror = null;
            e.currentTarget.src = FALLBACK;
          }}
        />
      </div>

      <h6 className="category-title">
        {item.categoryname || item.title}
      </h6>

      <small className="category-count">
        {item.count} products
      </small>
    </Link>
  </div>
))}
      </div>
    </div>
  );
}
