import { createContext, useState, useEffect } from "react";
import all_product from "../assets/all_product";

export const ShopContext = createContext(null);

const getDefaultCart = () => {
  let cart = {};
  for (let i = 0; i < all_product.length; i++) {
    cart[all_product[i].id] = 0; // initialize with product ids
  }
  return cart;
};

const ShopContextProvider = (props) => {
  // ✅ Load cart from localStorage (if exists), otherwise default cart
  const [cartIteam, setCartIteam] = useState(() => {
    const savedCart = localStorage.getItem("cart");
    return savedCart ? JSON.parse(savedCart) : getDefaultCart();
  });

  // ✅ Save cart to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cartIteam));
  }, [cartIteam]);

  const addToCart = (itemId) => {
    setCartIteam((prev) => ({
      ...prev,
      [itemId]: (prev[itemId] || 0) + 1,
    }));
  };

  const removeCart = (itemId) => {
    setCartIteam((prev) => ({
      ...prev,
      [itemId]: prev[itemId] > 0 ? prev[itemId] - 1 : 0,
    }));
  };

  const getTotalCartAmount = () => {
    let totalAmount = 0;
    for (const item in cartIteam) {
      if (cartIteam[item] > 0) {
        let itemInfo = all_product.find(
          (product) => product.id === Number(item)
        );
        if (itemInfo) {
          totalAmount += itemInfo.new_price * cartIteam[item];
        }
      }
    }
    return totalAmount;
  };

  const getTotalCartIteam = () => {
    let totalIteams = 0;
    for (const item in cartIteam) {
      if (cartIteam[item] > 0) {
        totalIteams += cartIteam[item];
      }
    }
    return totalIteams;
  };

  const contextValue = {
    getTotalCartAmount,
    getTotalCartIteam,
    all_product,
    cartIteam,
    addToCart,
    removeCart,
  };

  return (
    <ShopContext.Provider value={contextValue}>
      {props.children}
    </ShopContext.Provider>
  );
};

export default ShopContextProvider;
