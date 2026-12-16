import { createContext, useState } from "react";

export const MyWebsite = createContext()

export const ContextProvider = ({ children }) => {
  const [products, setProducts] = useState([]);
  // console.log(products)
  const [cartItems, setCartItems] = useState([]);

  // add to cart
  const addToCart = (product) => {
    const existingProduct = cartItems.find((item) => item.id === product.id);

    if (existingProduct) {
      incrementQuantity(product.id);
    } else {
      setCartItems([...cartItems, { ...product, quantity: 1 }]);
    }
  };

  // increase quantiy
  const incrementQuantity = (id) => {
    setCartItems((prev) =>
      prev.map((item) =>
        item === id ? { ...item, quantity: item.quantity + 1 } : item,
      ),
    );
  };

  // decrease quantity
  const decrementQuantity = (id) => {
    setCartItems((prev) =>
      prev
        .map((item) =>
          item.id === id ? { ...item, quantity: item.quantity - 1 } : item,
        )
        .filter((item) => item.quantity > 0),
    );
  };

  return (
    <MyWebsite.Provider
      value={{
        products,
        setProducts,
        cartItems,
        setCartItems,
        addToCart,
        incrementQuantity,
        decrementQuantity,
      }}
    >
      {children}
    </MyWebsite.Provider>
  );
};