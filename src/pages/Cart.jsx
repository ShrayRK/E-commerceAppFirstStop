import React from "react";
import { useCart } from "../context/CartContext";
import { useWishList } from "../context/WishListContext";
import { Link } from "react-router-dom";
import "./Cart.css";

export const Cart = () => {
  const { cart, updateQty, removeFromCart, emptyCart } = useCart();
  const { addToWishList } = useWishList();

  const handleAddToWishList = (pData) => {
    addToWishList(pData);
    removeFromCart(pData.brand);
  };

  const totalAmount = cart.reduce((acc, item) => acc + item.price * item.qty, 0);

  return (
    <div className="cart-page cart-container container py-5">
      <h2 className="mb-4">Your Cart</h2>

      {cart.length === 0 ? (
        <p>Your cart is empty</p>
      ) : (
        <>
          <p>Cart details</p>
          <div className="row g-0 align-items-start">
            <div className="col-md-8">
              {cart.map((pData) => (
              <div className="mb-4" key={pData.brand}>
                <div className="card">
                  <div className="row g-0">
                    <div className="col-md-4">
                      <img
                        src={pData.src}
                        alt={pData.brand}
                        className="img-fluid rounded-start"
                      />
                    </div>

                    <div className="col-md-8">
                      <div className="card-body">
                        <h5 className="card-title pb-2">{pData.brand}</h5>
                        <p className="card-text">
                          <strong>Rating:</strong> {pData.rating}
                        </p>
                        <p className="card-text">
                          <strong>Price:</strong> ${pData.price}
                        </p>

                        <div className="cart-quantity">
                          <button
                            onClick={() =>
                              pData.qty === 1
                                ? removeFromCart(pData.brand)
                                : updateQty(pData.brand, pData.qty - 1)
                            }
                          >
                            {pData.qty > 1 ? "-" : "✕"}
                          </button>
                          <span>{pData.qty}</span>
                          <button
                            onClick={() => updateQty(pData.brand, pData.qty + 1)}
                          >
                            +
                          </button>
                        </div>

                        <div className="space pt-4">
                          <button
                            type="button"
                            className="btn btn-danger"
                            onClick={() => removeFromCart(pData.brand)}
                          >
                            Remove
                          </button>
                          <button
                            type="button"
                            className="btn btn-secondary"
                            onClick={() => handleAddToWishList(pData)}
                          >
                            Move to Wishlist
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
            </div>
          
          <div className="col-md-4">
              <div className="cart-summary mt-5">
            <h3>Order Summary</h3>
            <ul className="list-group list-group-flush">
              {cart.map((product) => (
                  <li className="list-group-item d-flex justify-content-between align-items-center">
                    <spam><strong>{product.brand}</strong></spam>
                    <spam><strong>Qty:</strong> {product.qty}</spam>
                  </li>
              ))}
            </ul>
            <p className="total">Total: ${totalAmount.toFixed(2)}</p>
            <div className="mt-3 d-flex flex-wrap justify-content-center gap-3">
              <button type="button" className="btn btn-danger" onClick={emptyCart}>
                Empty Cart
              </button>
              <Link to="/checkout" className="btn btn-success">
                Go to Checkout
              </Link>
            </div>
          </div>
          </div>
          </div>
        </>
      )}
    </div>
  );
};
