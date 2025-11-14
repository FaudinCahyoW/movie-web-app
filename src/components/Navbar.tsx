import { Navbar, NavbarBrand } from "flowbite-react";
import { useMovieCartContext } from "../context/MovieCartContext";
import cartIcon from "/img/icons8-cart-48.png";
import { Link } from "react-router-dom";
export const NavbarComp = () => {
  const { totalItems } = useMovieCartContext();

  return (
    <Navbar
      fluid
      rounded
      className="bg-gray-800 border-b border-gray-700 sticky top-0 z-50"
    >
      {/* Brand */}
      <NavbarBrand href="/" className="flex items-center gap-2 justify-center text-center">
        <span className="self-center whitespace-nowrap text-2xl font-semibold text-white">
          Movie<span className="text-teal-400">Store</span>
        </span>
      </NavbarBrand>

      {/* Kanan: Cart + Toggle */}
      <div className="flex md:order-2 items-center gap-4">
        <Link to="/cart" className="relative">
          <img src={cartIcon} alt="Cart Icon" className="w-6 h-6" />
          {totalItems > 0 && (
            <span className="absolute -top-2 -right-2 bg-red-500 text-xs text-white rounded-full px-1.5">
              {totalItems}
            </span>
          )}
        </Link>
      </div>

    </Navbar>
  );
};
