
import { Link } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";
import "../component/ui/collection.css";
import { useEffect , useState } from "react";
import axios from "axios"

const FALLBACK = "https://placehold.co/500x500/f4f4f4/999999?text=No+Image";
                                                                                                                                                                    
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
