import React from 'react';
import { Link, NavLink } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { selectCartCount } from '../features/cart/cartSlice';

function Layout({ children }) {
  const cartCount = useSelector(selectCartCount);

  return (
    <div className="min-h-screen flex flex-col">
      <header className="border-b px-4 py-3 flex items-center justify-between">
        <Link to="/" className="font-semibold text-lg">
          Product Store
        </Link>
        <nav className="flex items-center gap-4">
          <NavLink to="/" className="text-sm">
            Home
          </NavLink>
          <NavLink to="/cart" className="relative text-sm">
            Cart
            {cartCount > 0 && (
              <span className="ml-1 px-2 py-0.5 text-xs rounded-full border">
                {cartCount}
              </span>
            )}
          </NavLink>
        </nav>
      </header>
      <main className="flex-1 px-4 py-4 max-w-6xl mx-auto w-full">
        {children}
      </main>
    </div>
  );
}

export default Layout;
