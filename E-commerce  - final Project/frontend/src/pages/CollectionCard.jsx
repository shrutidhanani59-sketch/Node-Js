import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";

import "../component/ui/collection.css";

const API = "http://localhost:3000/getproduct";

const FALLBACK =
  "https://placehold.co/500x500/f4f4f4/999999?text=No+Image";

export default function CollectionCard() {
  const { category } = useParams();

  const [allProducts, setAllProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");


  useEffect(() => {
  const getProducts = async () => {
    try {
      const response = await axios.get(API);

      console.log("API RESPONSE:", response.data);

      const products = response.data.getproduct || [];

      console.log("FIRST PRODUCT:", products[0]);
      console.log("PRODUCT FULL DATA:", JSON.stringify(products, null, 2));


      setAllProducts(products);
    } catch (err) {
      console.log("API ERROR:", err);
      setError("Products load nahi thay.");
    } finally {
      setLoading(false);
    }
  };

  getProducts();
}, []);

  

  const normalize = (value) => {
    return value?.toString().toLowerCase().replace(/[^a-z0-9]/g, "");
  };

  const categoryMap = {
    "clothing-and-accessories": "clothingandaccessories",
    "computers-and-printers": "computersandprinters",
  };

  const selectedCategory = categoryMap[category] || normalize(category);
  
const filteredProducts = allProducts.filter((p) => {
  return p.category?.discription?.toLowerCase() ===
    category?.toLowerCase();
});

  if (loading) {
    return <h3 className="text-center mt-5">Loading Products...</h3>;
  }

  if (error) {
    return <h3 className="text-center text-danger mt-5">{error}</h3>;
  }

  return (
    <div className="container py-4">
      <h2 className="text-center mb-4">
        {category || "All Products"}
      </h2>

      {filteredProducts.length === 0 ? (
        <h4 className="text-center">No Products Found</h4>
      ) : (
        <div className="row">
          {filteredProducts.map((p) => (
            <div
              className="col-lg-3 col-md-4 col-sm-6 mb-4"
              key={p._id}
            >
              <div className="card h-100 shadow-sm">
                <img
                  src={p.imgurl || FALLBACK}
                  alt={p.productName || "Product"}
                  className="card-img-top"
                  style={{
                    height: "250px",
                    objectFit: "contain",
                    padding: "10px",
                  }}
                  onError={(e) => {
                    e.currentTarget.onerror = null;
                    e.currentTarget.src = FALLBACK;
                  }}
                />

                <div className="card-body">
                  <h5 className="card-title">
                    {p.productName}
                  </h5>

                  <p className="card-text">
                    Price: ₹{p.price}
                  </p>

                  <p className="card-text">
                    Stock: {p.stock}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}