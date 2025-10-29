import React, { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { ToastContainer } from "react-toastify";
import { Range } from "react-range";

import { useCart } from "../context/CartContext";
import { useWishList } from "../context/WishListContext";
import { useSearch } from "../context/SearchContext";
import useFetch from "../useFetch";
import "./Products.css";

export const Products = () => {
  const { data, loading } = useFetch(
    "https://first-stop-app-data-base.vercel.app/products"
  );

  const { addToCart } = useCart();
  const { addToWishList, wish, removeFromList } = useWishList();
  const { searchQuery } = useSearch();
  const { category } = useParams();

  const [productData, setProductData] = useState([]);
  const [selectedCategories, setSelectedCategories] = useState([]);
  const [selectedRating, setSelectedRating] = useState("");
  const [priceRange, setPriceRange] = useState([0, 2000]);
  const [sortOrder, setSortOrder] = useState("None");

  const handleCategoryChange = (event) => {
    const value = event.target.value;
    setSelectedCategories((prev) =>
      prev.includes(value) ? prev.filter((c) => c !== value) : [...prev, value]
    );
  };

  const filteredProducts = data?.filter((product) => 
    product.brand.toLowerCase().includes(searchQuery.toLowerCase())
  );

  useEffect(() => {
    if (!data) return;

    let filtered = data;

    if (category) {
      filtered = filtered.filter((p) => p.category === category);
    }

    if (selectedCategories.length > 0) {
      filtered = filtered.filter((p) =>
        selectedCategories.includes(p.category)
      );
    }

    if (searchQuery.trim() !== "") {
      filtered = filtered.filter((p) =>
        p.brand.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    if (selectedRating !== "") {
      if (selectedRating === "4 and above"){
        filtered = filtered.filter((product) => product.rating >= 4);
      } else if (selectedRating === "7 and above"){
        filtered = filtered.filter((product) => product.rating >= 7);
      }
    }

    filtered = filtered.filter(
      (p) => p.price >= priceRange[0] && p.price <= priceRange[1]
    );

    if (sortOrder !== "None") {
      if (sortOrder === "LowToHigh") {
        filtered = [...filtered].sort((a, b) => a.price - b.price);
      } else if (sortOrder === "HighToLow") {
        filtered = [...filtered].sort((a, b) => b.price - a.price);
      }
    }

    setProductData(filtered);
  }, [
    category,
    selectedCategories,
    selectedRating,
    priceRange,
    sortOrder,
    searchQuery,
    data,
  ]);

  return (
    <div className="Products container-fluid">
      <div className="row">
        <div className="col-md-3 col-lg-2 p-4">
          {category && (
            <div className="sort-section mb-4">
              <label htmlFor="sortPrice">
                <h2>Sort by Price</h2>
              </label>
              <select
                id="sortPrice"
                value={sortOrder}
                onChange={(e) => setSortOrder(e.target.value)}
                className="p-1 form-control text-center fw-bold"
              >
                <option value="None">None</option>
                <option value="LowToHigh">Price: Low to High</option>
                <option value="HighToLow">Price: High to Low</option>
              </select>
            </div>
          )}
          {!category && (
            <div className="filters-section mb-5">
              <h2 className="text-center mb-4">Filters</h2>
              <div className="filter-block mb-4">
                <label htmlFor="sortPrice">
                  <h5>Sort by Price</h5>
                </label>
                <select
                  id="sortPrice"
                  value={sortOrder}
                  onChange={(e) => setSortOrder(e.target.value)}
                  className="p-1 form-control text-center fw-bold"
                >
                  <option value="None">None</option>
                  <option value="LowToHigh">Price: Low to High</option>
                  <option value="HighToLow">Price: High to Low</option>
                </select>
              </div>

              <div className="filter-block mb-4">
                <h5>Category</h5>
                {[
                  "Bags",
                  "Clothing",
                  "Accessories",
                  "Kids",
                  "Home Decor",
                  "Beauty",
                ].map((cat) => (
                  <div key={cat} className="form-check text-start">
                    <input
                      className="form-check-input"
                      type="checkbox"
                      value={cat}
                      id={cat}
                      checked={selectedCategories.includes(cat)}
                      onChange={handleCategoryChange}
                    />
                    <label className="form-check-label ms-2" htmlFor={cat}>
                      {cat}
                    </label>
                  </div>
                ))}
              </div>
              <div className="filter-block mb-4">
                <h5>Rating</h5>
                {["4 and above", "7 and above"].map((range) => (
                  <div key={range} className="form-check text-start">
                    <input
                      className="form-check-input"
                      type="radio"
                      name="rating"
                      value={range}
                      id={range}
                      checked={selectedRating === range}
                      onChange={(e) => {
                        if (selectedRating === e.target.value) {
                          setSelectedRating("");
                        } else {
                          setSelectedRating(e.target.value);
                        }
                      }}
                    />
                    <label className="form-check-label ms-2" htmlFor={range}>
                      {range}
                    </label>
                  </div>
                ))}
              </div>

              <div className="filter-block">
                <h5>Price Range</h5>
                <div className="d-flex justify-content-between fw-bold mb-1">
                  <span>${priceRange[0]}</span>
                  <span>${priceRange[1]}</span>
                </div>
                <Range
                  step={10}
                  min={0}
                  max={2000}
                  values={priceRange}
                  onChange={(values) => setPriceRange(values)}
                  renderTrack={({ props, children }) => (
                    <div
                      {...props}
                      style={{
                        ...props.style,
                        height: "6px",
                        width: "100%",
                        background: "linear-gradient(to right, #ddd, #007bff)",
                        borderRadius: "3px",
                        marginTop: "10px",
                      }}
                    >
                      {children}
                    </div>
                  )}
                  renderThumb={({ props }) => {
                    const { key, ...restProps } = props;
                    return (
                      <div
                        key={key}
                        {...restProps}
                        style={{
                          ...restProps.style,
                          height: "20px",
                          width: "20px",
                          borderRadius: "50%",
                          backgroundColor: "#007bff",
                        }}
                      />
                    );
                  }}
                />
                <p className="text-center mt-2 fw-bold">
                  ${priceRange[0]} - ${priceRange[1]}
                </p>
              </div>
            </div>
          )}
        </div>
        <div className="col-md-9 col-lg-10 p-4">
          <div className="d-flex justify-content-between align-items-center mb-3">
            <h2 className="m-0">
              {category ? `${category}` : "All Products"} ({productData.length})
            </h2>
          </div>

          {loading ? (
            <p className="text-center mt-5">Loading...</p>
          ) : productData.length === 0 ? (
            <p className="text-center mt-5 display-6 fw-bold">
              No Products Found.
            </p>
          ) : (
            <div className="row">
              {productData.map((pData) => {
                const inWishList = wish.some(
                  (item) => item.brand === pData.brand
                );
                return (
                  <div className="col-md-6 col-lg-4 mb-4" key={pData.brand}>
                    <div className="card h-100">
                      <img
                        src={pData.src}
                        alt={pData.brand}
                        className="card-img-top"
                      />
                      <div className="card-body text-center">
                        <h5 className="card-title">{pData.brand}</h5>
                        <p className="card-text mb-1">
                          <strong>Rating:</strong> {pData.rating}
                        </p>
                        <p className="card-text mb-2">
                          <strong>Price:</strong> $ {pData.price} 
                        </p>
                        <Link
                          to={`/productDetails/${pData.brand}`}
                          className="link-dark link-offset-2 link-underline-opacity-25 link-underline-opacity-100-hover d-block mb-2"
                        >
                          Details
                        </Link>
                        <div className="d-flex justify-content-center gap-2">
                          <button
                            className="btn btn-secondary"
                            onClick={() =>
                              !inWishList
                                ? addToWishList(pData)
                                : removeFromList(pData.brand)
                            }
                          >
                            {inWishList
                              ? "Remove from WishList"
                              : "Add to Wishlist"}
                          </button>
                          <button
                            className="btn btn-secondary"
                            onClick={() => addToCart(pData)}
                          >
                            Add to Cart
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
      <ToastContainer />
    </div>
  );
};
