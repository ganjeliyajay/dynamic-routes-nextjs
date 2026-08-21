"use client";
import { createContext, useContext, useEffect, useState } from "react";

export const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState([]);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    const data = localStorage.getItem("cart");

    if (data) {
      setCart(JSON.parse(data));
    }

    setIsLoaded(true);
  }, []);

  useEffect(() => {
    if (isLoaded) {
      localStorage.setItem("cart", JSON.stringify(cart));
    }
  }, [cart, isLoaded]);

  const addToCart = (product) => {
    const findProduct = cart.find((pro) => pro.id === product.id);

    if (findProduct) {
      const updateProduct = cart.map((pro) =>
        pro.id === product.id ? { ...pro, quantity: pro.quantity + 1 } : pro,
      );
      setCart(updateProduct);
    } else {
      setCart([
        ...cart,
        {
          ...product,
          quantity: 1,
        },
      ]);
    }
  };

  const incrementQuality = (productId) => {
    const updateProduct = cart.map((product) =>
      product.id === productId
        ? { ...product, quantity: product.quantity + 1 }
        : product,
    );
    setCart(updateProduct);
  };

  const decrementQuality = (productId) => {
    const updateproduct = cart
      .map((product) =>
        product.id === productId
          ? { ...product, quantity: product.quantity - 1 }
          : product,
      )
      .filter((pro) => pro.quantity > 0);
    setCart(updateproduct);
  };

  const removeProduct = (productId) => {
    const updateProduct = cart.filter((product) => product.id !== productId);
    setCart(updateProduct);
  };

  return (
    <CartContext.Provider
      value={{
        cart,
        setCart,
        addToCart,
        decrementQuality,
        incrementQuality,
        removeProduct,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

//hook banayo

export const useCart = () => {
  return useContext(CartContext);
};
