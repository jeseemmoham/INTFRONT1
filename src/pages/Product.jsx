import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom"; // for redirect

function Product() {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");
  const [message, setMessage] = useState("");
  const navigate = useNavigate(); // for redirect

  // ✅ FETCH PRODUCTS (ALL OR SEARCHED) WITH JWT CHECK
  async function fetchProducts(searchValue = "") {
    const token = localStorage.getItem("token"); // 🔑 check if signed in

    if (!token) {
      alert("You must sign in to search products!");
      navigate("/signin"); // redirect to signin page
      return;
    }

    try {
      let url = "https://intback-t5vc.onrender.com/products";
      if (searchValue) {
        url += `?search=${searchValue}`;
      }

      const res = await fetch(url, {
        headers: {
          "Authorization": `Bearer ${token}`, // send token to backend
        },
      });

      // Optional: handle unauthorized response
      if (res.status === 401 || res.status === 403) {
        alert("Session expired. Please sign in again.");
        localStorage.removeItem("token");
        navigate("/signin");
        return;
      }

      const data = await res.json();

      if (data.products && data.products.length > 0) {
        setProducts(data.products);
        setMessage("");
      } else {
        setProducts([]);
        setMessage("No products found");
      }
    } catch (error) {
      setProducts([]);
      setMessage("Server error");
    }
  }

  // ✅ LOAD ALL PRODUCTS INITIALLY
  useEffect(() => {
    fetchProducts();
  }, []);

  return (
    <div style={{ padding: "30px" }}>
      <h1 style={{ textAlign: "center" }}>Products</h1>

      {/* 🔍 SEARCH BAR */}
      <div style={{ textAlign: "center", marginBottom: "20px" }}>
        <input
          type="text"
          placeholder="Search anime (naruto, demon...)"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={{ padding: "8px", width: "250px" }}
        />
        <button
          onClick={() => fetchProducts(search)}
          style={{ marginLeft: "10px", padding: "8px" }}
        >
          Search
        </button>
      </div>

      {/* ❌ NOT FOUND MESSAGE */}
      {message && <h3 style={{ textAlign: "center" }}>{message}</h3>}

      {/* 📦 PRODUCT LIST */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
          gap: "20px",
        }}
      >
        {products.map((item) => (
          <div
            key={item._id}
            style={{
              border: "1px solid #ccc",
              padding: "15px",
              textAlign: "center",
            }}
          >
            <img
              src={item.img}
              alt={item.title}
              style={{
                width: "100%",
                height: "150px",
                objectFit: "cover",
              }}
            />
            <h3>{item.title}</h3>
            <p>₹ {item.price}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Product;
