import React, { useState, useEffect } from "react";
import { useCart } from "../context/CartContext";
import { useLogin } from "../context/LoginContext";
import { useLocation, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import "./Checkout.css";

export const Checkout = () => {
  const { cart, emptyCart } = useCart();
  const { user, addAddress, addOrder } = useLogin();
  const navigate = useNavigate();
  const location = useLocation();

  const [selectedAddress, setSelectedAddress] = useState("");
  const [tempNewAddressInput, setTempNewAddressInput] = useState("");
  const [orderPlaced, setOrderPlaced] = useState(false);

  const addresses = user?.addresses || [];

  useEffect(() => {
    if (cart.length === 0 && !orderPlaced) {
      navigate("/cart");
    }

    if (addresses.length > 0 && !selectedAddress) {
      setSelectedAddress(addresses[0]);
    }
  }, [cart, navigate, orderPlaced, addresses, location, selectedAddress]);

  if (cart.length === 0 && !orderPlaced) {
    return null;
  }

  const totalAmount = cart.reduce(
    (acc, pData) => acc + pData.price * pData.qty,
    0
  );

  const handlePlaceOrder = (event) => {
    event.preventDefault();

    let finalShippingAddress = selectedAddress;
    if (
      (selectedAddress === "new" || addresses.length === 0) &&
      tempNewAddressInput.trim() !== ""
    ) {
      finalShippingAddress = tempNewAddressInput.trim();
      addAddress(finalShippingAddress);
    }

    if (!finalShippingAddress || finalShippingAddress.trim() === "") {
      toast.error("Please select or enter a shipping address.");
      return;
    }

    const orderDetails = {
      id: Date.now(),
      items: cart,
      total: totalAmount,
      address: finalShippingAddress,
      date: new Date().toLocaleString(),
    };

    addOrder(orderDetails);
    emptyCart();
    setOrderPlaced(true);
    toast.success("Order placed successfully!");

    setTimeout(() => {
      navigate("/userProfile");
    }, 2000);
  };

  return (
    <div className="Checkout">
      <h2 className="checkout-title">Checkout</h2>

      {orderPlaced ? (
        <div className="checkout-success">
          <h4>Your order has been placed successfully!</h4>
          <p className="mt-3">
            Redirecting you to your profile page to view order confirmation...
          </p>
        </div>
      ) : (
        <form onSubmit={handlePlaceOrder} className="checkout-form">
          <div className="row">
            <div className="col-md-6">
               <div className="checkout-card">
            <h4>Order Summary</h4>
            <ul>
              {cart.map((item) => (
                <li key={item.brand}>
                  {item.brand} (x{item.qty})
                  <span>${(item.price * item.qty).toFixed(2)}</span>
                </li>
              ))}
              <li>
                Total
                <span>${totalAmount.toFixed(2)}</span>
              </li>
            </ul>
          </div>
            </div>
         <div className="col-md-6">
            <div className="checkout-card">
            <h4>Shipping Address</h4>

            {addresses.length > 0 ? (
              <>
                <p className="mb-2">Select a saved address:</p>
                {addresses.map((addr, index) => (
                  <div className="form-check" key={index}>
                    <input
                      className="form-check-input"
                      type="radio"
                      name="shippingAddress"
                      id={`address-${index}`}
                      value={addr}
                      checked={selectedAddress === addr}
                      onChange={() => {
                        setSelectedAddress(addr);
                        setTempNewAddressInput("");
                      }}
                    />
                    <label
                      className="form-check-label"
                      htmlFor={`address-${index}`}
                    >
                      {addr}
                    </label>
                  </div>
                ))}
              </>
            ) : (
              <p>No saved addresses. Please add one below.</p>
            )}

            <div className="form-check mt-3">
              <input
                className="form-check-input"
                type="radio"
                name="shippingAddress"
                id="newTempAddress"
                value="new"
                checked={
                  selectedAddress === "new" || addresses.length === 0
                }
                onChange={() => setSelectedAddress("new")}
              />
              <label
                className="form-check-label"
                htmlFor="newTempAddress"
              >
                Enter a new address
              </label>
            </div>

            {(selectedAddress === "new" || addresses.length === 0) && (
              <textarea
                id="tempNewShippingAddress"
                rows="5"
                value={tempNewAddressInput}
                onChange={(e) => setTempNewAddressInput(e.target.value)}
                required={
                  selectedAddress === "new" || addresses.length === 0
                }
                placeholder="Enter full shipping address for this order"
              ></textarea>
            )}
          </div>    
         </div>
          </div>
          <button
            type="submit"
            className="place-order-btn"
            disabled={
              !(
                (selectedAddress && selectedAddress !== "new") ||
                ((selectedAddress === "new" || addresses.length === 0) &&
                  tempNewAddressInput.trim() !== "")
              )
            }
          >
            Place Order
          </button>
        </form>
      )}
    </div>
  );
};
