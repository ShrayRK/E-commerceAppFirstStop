import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import useFetch from "../useFetch";
import "./ProductDetails.css";

import { useCart } from "../context/CartContext";
import { useWishList } from "../context/WishListContext";

export const ProductDetails = () => {
  const { data } = useFetch(
    "https://first-stop-app-data-base.vercel.app/products"
  );

  const { addToCart } = useCart();
  const { addToWishList, removeFromList, wish } = useWishList();

  const { brand } = useParams();
  const [productDetails, setProductDetails] = useState(null);

  useEffect(() => {
    if (!data) return;

    let details = data.find((p) => p.brand === brand);
    const inWish = wish.find((item) => item.brand === brand);
    if (inWish) {
      details = inWish;
    }
    setProductDetails(details);
  }, [brand, data, wish]);

  return (
    <>
      <div className="ProductDetails">
        {productDetails && (
          <div className="cardProduct">
            <div className="row g-0">
              <div className="col-lg-5 col-md-12">
                <img
                  src={productDetails.src}
                  className="img-fluid rounded-start cardProductImg"
                  alt={productDetails.brand}
                />
              </div>

              <div className="col-lg-7 col-md-12">
                <div className="cardProduct-body">
                  <h4 className="cardProduct-title">{productDetails.brand}</h4>

                  <div className="cardProduct-text">
                    <p>
                      <strong>Details: </strong>
                      {productDetails.details}
                    </p>
                    <p>
                      <strong>Description: </strong>
                      {productDetails.description}
                    </p>
                    <p>
                      <strong>Rating: </strong>
                      {productDetails.rating}
                    </p>
                    <p>
                      <strong>Price: </strong>
                      <small className="text-body-secondary">
                       $ {productDetails.price} 
                      </small>
                    </p>
                    <p>
                      <strong>Origin: </strong>Made in {productDetails.country}
                    </p>
                  </div>

                  <div className="cardProductSpace">
                    <button
                      type="button"
                      className="btn btn-secondary"
                      onClick={() =>
                        !productDetails.isInWishlist
                          ? addToWishList(productDetails)
                          : removeFromList(productDetails.brand)
                      }
                    >
                      {productDetails?.isInWishlist
                        ? "Remove from Wishlist"
                        : "Add to Wishlist"}
                    </button>

                    <button
                      type="button"
                      className="btn btn-secondary"
                      onClick={() => addToCart(productDetails)}
                    >
                      Add to Cart
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </>
  );
};
