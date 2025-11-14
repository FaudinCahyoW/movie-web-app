import { useEffect, useState } from "react";
import type { MovieCartItem } from "../types/movieCartItem";

export function useMovieCarts() {
  const [cart, setCart] = useState<MovieCartItem[]>(() => {
    const saved = localStorage.getItem("movie-cart")
    return saved ? JSON.parse(saved) : []
  });

  useEffect(()=> {
    localStorage.setItem("movie-cart", JSON.stringify(cart))
  }, [cart])

  const addToCart = (item: MovieCartItem) => {
    setCart((prev) => [...prev, item]);
  };

  const removeFromCart = (id: number) => {
    setCart((prev) => prev.filter((item) => item.id !== id));
  };

  const updateQuantity = (id: number, quantity: number) => {
    setCart((prev) =>
      prev.map((item) => (item.id === id? { ...item, quantity } : item))
    );
  };

  const totalItems = cart.reduce((sum, m)=> sum + (m.quantity || 1),0)

  return{cart, addToCart, removeFromCart, updateQuantity, totalItems}
}
