
import { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

import "../component/ui/collection.css";

const API = "http://localhost:3000/addcatalog";

const FALLBACK =
  "https://placehold.co/500x500/f4f4f4/999999?text=No+Image";

const PAGE_PER_DATA = 8;

export default function Catalog() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);

  // GET PRODUCTS
  useEffect(() => {
    const getProducts = async () => {
      try {
        const response = await axios.get(API);

        console.log("API RESPONSE:", response.data);

        const data = response.data.data;

        if (Array.isArray(data)) {
          setProducts(data);
        } else if (data && typeof data === "object") {
          setProducts([data]);
        } else {
          setProducts([]);
        }
      } catch (error) {
        console.log("Product Fetch Error:", error);
        setProducts([]);
      } finally {
        setLoading(false);
      }
    };

    getProducts();
  }, []);

  // PAGINATION
  const totalPages = Math.ceil(
    products.length / PAGE_PER_DATA
  );

  const lastIndex = currentPage * PAGE_PER_DATA;
  const firstIndex = lastIndex - PAGE_PER_DATA;

  const currentProducts = products.slice(
    firstIndex,
    lastIndex
  );

  const changePage = (page) => {
    if (page >= 1 && page <= totalPages) {
      setCurrentPage(page);
      window.scrollTo(0, 0);
    }
  };

  // LOADING
  if (loading) {
    return (
      <h3 className="text-center mt-5">
        Loading Products...
      </h3>
    );
  }

  return (
    <div className="container py-4">
      <h2 className="text-center mb-4">
        Catalog
      </h2>

      {/* PRODUCT CARDS */}
      <div className="row">
        {currentProducts.length > 0 ? (
          currentProducts.map((p) => (
            <div
              className="col-lg-3 col-md-4 col-sm-6 mb-4"
              key={p._id}
            >
              <Link
                to={`/catalog/${p._id}`}
                className="text-decoration-none text-dark"
              >
                <div className="card h-100 shadow-sm">
                  <img
                    src={p.imgurl || FALLBACK}
                    alt={p.productName || "Product"}
                    className="card-img-top"
                    style={{
                      height: "250px",
                      width: "100%",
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

                    <p className="fw-bold">
                      Price: ₹{p.price}
                    </p>

                    <p>
                      Stock: {p.stock}
                    </p>
                  </div>
                </div>
              </Link>
            </div>
          ))
        ) : (
          <div className="col-12">
            <h4 className="text-center">
              No Products Found
            </h4>
          </div>
        )}
      </div>

      {/* PAGINATION */}
      {totalPages > 1 && (
        <div className="d-flex justify-content-center mt-4">
          <nav>
            <ul className="pagination">

              {/* PREVIOUS */}
              <li
                className={`page-item ${
                  currentPage === 1 ? "disabled" : ""
                }`}
              >
                <button
                  className="page-link"
                  onClick={() =>
                    changePage(currentPage - 1)
                  }
                  disabled={currentPage === 1}
                >
                  Previous
                </button>
              </li>

              {/* PAGE NUMBERS */}
              {Array.from(
                { length: totalPages },
                (_, i) => i + 1
              ).map((page) => (
                <li
                  key={page}
                  className={`page-item ${
                    currentPage === page ? "active" : ""
                  }`}
                >
                  <button
                    className="page-link"
                    onClick={() => changePage(page)}
                  >
                    {page}
                  </button>
                </li>
              ))}

              {/* NEXT */}
              <li
                className={`page-item ${
                  currentPage === totalPages ? "disabled" : ""
                }`}
              >
                <button
                  className="page-link"
                  onClick={() =>
                    changePage(currentPage + 1)
                  }
                  disabled={currentPage === totalPages}
                >
                  Next
                </button>
              </li>

            </ul>
          </nav>
        </div>
      )}
    </div>
  );
}
