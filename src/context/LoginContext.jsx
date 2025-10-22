import { createContext, useContext, useState, useEffect } from "react";

const LoginContext = createContext();

export const LoginProvider = ({ children }) => {
  const [user, setUser] = useState({
    name: "",
    addresses: [],
    orders: [],
  });

  // Load user from localStorage when app starts
  useEffect(() => {
    const storedUser = localStorage.getItem("loggedInUser");
    if (storedUser) {
      const parsedUser = JSON.parse(storedUser);

      // Normalize data structure
      if (parsedUser.address && !parsedUser.addresses) {
        parsedUser.addresses = [parsedUser.address];
        delete parsedUser.address;
      } else if (!parsedUser.addresses) {
        parsedUser.addresses = [];
      }

      if (!parsedUser.orders) {
        parsedUser.orders = [];
      }

      setUser(parsedUser);
    }
  }, []);

  // Save user data to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem("loggedInUser", JSON.stringify(user));
  }, [user]);

  // Address management
  const addAddress = (newAddress) => {
    if (!newAddress.trim()) return;
    setUser((prev) => ({
      ...prev,
      addresses: [...(prev.addresses || []), newAddress.trim()],
    }));
  };

  const removeAddress = (addressToRemove) => {
    setUser((prev) => ({
      ...prev,
      addresses: (prev.addresses || []).filter(
        (addr) => addr !== addressToRemove
      ),
    }));
  };

  const updateAddress = (oldAddress, newAddress) => {
    if (!newAddress.trim()) return;
    setUser((prev) => ({
      ...prev,
      addresses: (prev.addresses || []).map((addr) =>
        addr === oldAddress ? newAddress.trim() : addr
      ),
    }));
  };

  // Order management
  const addOrder = (order) => {
    setUser((prev) => ({
      ...prev,
      orders: [...(prev.orders || []), order],
    }));
  };

  return (
    <LoginContext.Provider
      value={{ user, setUser, addAddress, removeAddress, updateAddress, addOrder }}
    >
      {children}
    </LoginContext.Provider>
  );
};

export const useLogin = () => useContext(LoginContext);
