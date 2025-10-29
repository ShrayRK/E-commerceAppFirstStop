import React, { useEffect, useState } from "react";
import { useLogin } from "../context/LoginContext";
import { useNavigate } from "react-router-dom";
import { ToastContainer } from "react-toastify";
import { FaMapMarkerAlt, FaBoxOpen, FaUserCircle } from "react-icons/fa";
import "./UserProfile.css";

export const UserProfile = () => {
  const { user, addAddress, removeAddress, updateAddress, logoutUser } = useLogin();
  const navigate = useNavigate();

  const [newAddressInput, setNewAddressInput] = useState("");
  const [editAddressIndex, setEditAddressIndex] = useState(null);
  const [editedAddressText, setEditedAddressText] = useState("");

  useEffect(() => {
    if (!user) {
      navigate("/");
    }
  }, [user, navigate]);

  const handleAddressSubmit = (event) => {
    event.preventDefault();
    if (newAddressInput.trim() !== "") {
      addAddress(newAddressInput);
      setNewAddressInput("");
    }
  };

  const handleEditAddressSave = (event, oldAddress) => {
    event.preventDefault();
    if (editedAddressText.trim() !== "") {
      updateAddress(oldAddress, editedAddressText);
      setEditAddressIndex(null);
      setEditedAddressText("");
    }
  };

  const handleLogout = () => {
    logoutUser();
    navigate("/");
  };

  const addresses = user?.addresses || [];

  return (
    <div className="user-dashboard container">
      <h2 className="dashboard-title">My Account</h2>

      <div className="profile-section">
        <div className="profile-card">
          <FaUserCircle className="profile-icon" />
          <h3>{user?.name || "Guest User"}</h3>
          <p className="email-text">{user?.email}</p>
        </div>

        <div className="details-grid">
          <div className="card-section">
            <h4 className="section-title">
              <FaMapMarkerAlt /> Saved Addresses
            </h4>
            {addresses.length === 0 ? (
              <p className="empty-text">No addresses saved yet.</p>
            ) : (
              <ul className="address-list">
                {addresses.map((addr, index) => (
                  <li key={index} className="address-item">
                    {editAddressIndex === index ? (
                      <form
                        onSubmit={(e) => handleEditAddressSave(e, addr)}
                        className="address-edit-form"
                      >
                        <textarea
                          value={editedAddressText}
                          onChange={(e) => setEditedAddressText(e.target.value)}
                          required
                        ></textarea>
                        <div className="address-actions">
                          <button type="submit" className="save-btn">Save</button>
                          <button
                            type="button"
                            className="cancel-btn"
                            onClick={() => setEditAddressIndex(null)}
                          >
                            Cancel
                          </button>
                        </div>
                      </form>
                    ) : (
                      <>
                        <p className="address-text">{addr}</p>
                        <div className="address-actions">
                          <button
                            className="edit-btn"
                            onClick={() => {
                              setEditAddressIndex(index);
                              setEditedAddressText(addr);
                            }}
                          >
                            Edit
                          </button>
                          <button
                            className="delete-btn"
                            onClick={() => removeAddress(addr)}
                          >
                            Remove
                          </button>
                        </div>
                      </>
                    )}
                  </li>
                ))}
              </ul>
            )}

            <form onSubmit={handleAddressSubmit} className="add-address-form">
              <textarea
                value={newAddressInput}
                onChange={(e) => setNewAddressInput(e.target.value)}
                placeholder="Enter a new full shipping address"
                required
              ></textarea>
              <button type="submit" className="add-btn">Add Address</button>
            </form>
            <button onClick={handleLogout} className="logout-btn">Logout</button>
          </div>

          <div className="card-section">
            <h4 className="section-title">
              <FaBoxOpen /> Order History
            </h4>
            {user?.orders && user.orders.length > 0 ? (
              <ul className="order-list">
                {user.orders.map((order) => (
                  <li key={order.id} className="order-item">
                    <div className="order-header">
                      <p><strong>Order ID:</strong> {order.id}</p>
                      <p><strong>Date:</strong> {order.date}</p>
                    </div>
                    <p><strong>Total:</strong> $ {order.total.toFixed(2)}</p>
                    <p><strong>Address:</strong> {order.address}</p>
                    <ul className="order-items">
                      {order.items.map((item, i) => (
                        <li key={i}>
                          {item.brand} (x{item.qty}) - $ {item.price * item.qty}
                        </li>
                      ))}
                    </ul>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="empty-text">No orders placed yet.</p>
            )}
          </div>
        </div>
      </div>

      <ToastContainer />
    </div>
  );
};
