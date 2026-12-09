import { useState } from "react";
import "../../component/ui/Addproduct.css";
import { useEffect } from "react";
import axios from "axios"

function Addproduct() {
  const [category, setCategory] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("");

  const [productName, setProductName] = useState("");
  const [Stock, setStock] = useState();
  const [Price, setPrice] = useState();
  const [imgurl, setimgurl] = useState();

  const API = "http://localhost:3000/allcategory";
  const API2 = "http://localhost:3000/addproduct"

  useEffect(() => {
    async function getdata() {
      const response = await axios.get(API);

      if (response.status == 200) {
        setCategory(response.data.category);
      } else {
        console.log();
      }

    }
    getdata();
  }, [])

const handelsubmit = async (e) => {
  e.preventDefault();

  const productData = {
    productName: productName,
    stock: Number(Stock),
    price: Number(Price),
    imgurl: imgurl,
    category: selectedCategory,
  };

  try {
    const response = await axios.post(API2, productData);

    console.log("Added Product:", response.data);
    alert("Product Added Successfully!");

    // Form clear
    setProductName("");
    setStock("");
    setPrice("");
    setimgurl("");
    setSelectedCategory("");

  } catch (error) {
    console.log("Error:", error.response?.data || error.message);
  }
};
  return (
    <div className="ap-page">
      <div className="ap-card">
        <h1 className="ap-title">Add Product</h1>
        <p className="ap-subtitle">Fill in the details below to add a new product.</p>

        <form className="ap-form" onSubmit={handelsubmit}>
          <div className="ap-field">
            <label htmlFor="productName">Product Name</label>
            <input
              id="productName"
              type="text"
              name="productName"
              placeholder="e.g. iPhone 15"
              onChange={(e) => setProductName(e.target.value)}
            />
          </div>

          <div className="ap-row">
            <div className="ap-field">
              <label htmlFor="stock">Stock</label>
              <input
                id="stock"
                type="number"
                name="stock"
                min="0"
                placeholder="e.g. 25"
                onChange={(e) => setStock(e.target.value)}
              />
            </div>

            <div className="ap-field">
              <label htmlFor="price">Price (₹)</label>
              <input
                id="price"
                type="number"
                name="price"
                min="0"
                placeholder="e.g. 49999"
                onChange={(e) => setPrice(e.target.value)}
              />
            </div>
          </div>

          <div className="ap-field">
            <label htmlFor="image">Image URL</label>
            <input
              id="image"
              type="text"
              name="image"
              placeholder="https://example.com/image.jpg"
              onChange={(e) => setimgurl(e.target.value)}
            />
          </div>

          <div className="ap-field">
            <label htmlFor="category">Category</label>

            <select
              id="category"
              name="category"
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              required
            >
              <option value="">Select Category</option>

              {category.map((element) => (
                <option key={element._id} value={element._id}>
                  {element.categoryname}
                </option>
              ))}
            </select>
          </div>

          <input className="ap-submit" type="submit" value="Add Product" />
        </form>
      </div>
    </div>
  );
}

export default Addproduct;