import React, { useState, useEffect, useCallback } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { FiMenu, FiX, FiShoppingCart, FiUser, FiMoon, FiSun, FiChevronDown } from 'react-icons/fi';
import { selectCartCount } from '../features/cart/cartSlice';
import { setCategory, selectCategory, selectAllProducts } from '../features/products/productsSlice';
import useDarkMode from './useDarkmode';

export default function Navbar() {
  const dispatch = useDispatch();
  const cartCount = useSelector(selectCartCount);
  const currentCategory = useSelector(selectCategory);
  const allProducts = useSelector(selectAllProducts);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [catOpen, setCatOpen] = useState(false);
  const [categories, setCategories] = useState([]);
  const { isDark, toggleDark } = useDarkMode();

  // derive categories from products (safe fallback if you also fetch categories endpoint)
  useEffect(() => {
    const set = new Set(allProducts.map(p => p.category));
    setCategories(['all', ...Array.from(set)]);
  }, [allProducts]);

  const toggleMobile = useCallback(() => setMobileOpen(v => !v), []);
  const toggleCat = useCallback(() => setCatOpen(v => !v), []);

  const chooseCategory = (c) => {
    dispatch(setCategory(c));
    setCatOpen(false);
    setMobileOpen(false);
  };

  return (
    <header className="w-full bg-white dark:bg-gray-900 border-b dark:border-gray-700 sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* left: logo */}
          <div className="flex items-center gap-4">
            <button onClick={toggleMobile} className="md:hidden p-2 rounded hover:bg-gray-100 dark:hover:bg-gray-800">
              {mobileOpen ? <FiX size={20} /> : <FiMenu size={20} />}
            </button>

            <Link to="/" className="text-lg font-semibold text-gray-900 dark:text-gray-100">
              Product Store
            </Link>

            {/* categories dropdown (desktop) */}
            <div className="hidden md:block relative">
              <button onClick={toggleCat} className="ml-4 inline-flex items-center gap-2 px-3 py-2 rounded hover:bg-gray-100 dark:hover:bg-gray-800">
                <span className="text-sm">Category: <span className="font-medium">{currentCategory}</span></span>
                <FiChevronDown />
              </button>

              {catOpen && (
                <div className="absolute mt-2 bg-white dark:bg-gray-800 border dark:border-gray-700 rounded shadow-lg w-44">
                  <ul>
                    {categories.map(cat => (
                      <li key={cat}>
                        <button
                          onClick={() => chooseCategory(cat)}
                          className="w-full text-left px-3 py-2 text-sm hover:bg-gray-100 dark:hover:bg-gray-700"
                        >
                          {cat === 'all' ? 'All Categories' : cat}
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </div>

          {/* center: search (optional small) */}
          <div className="hidden sm:flex flex-1 justify-center px-4">
            <input
              /* if you're using Redux search state, wire onChange to dispatch(setSearch) */
              placeholder="Search products..."
              className="w-full max-w-xl border rounded px-3 py-2 text-sm bg-gray-50 dark:bg-gray-800 dark:border-gray-700"
            />
          </div>

          {/* right: actions */}
          <div className="flex items-center gap-3">
            <button
              onClick={toggleDark}
              className="p-2 rounded hover:bg-gray-100 dark:hover:bg-gray-800"
              aria-label="Toggle dark mode"
            >
              {isDark ? <FiSun /> : <FiMoon />}
            </button>

            <NavLink to="/cart" className="relative p-2 rounded hover:bg-gray-100 dark:hover:bg-gray-800">
              <FiShoppingCart size={20} />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-red-600 text-white text-xs px-2 py-0.5 rounded-full">
                  {cartCount}
                </span>
              )}
            </NavLink>

            <NavLink to="/profile" className="flex items-center gap-2 px-3 py-1 border rounded hover:bg-gray-50 dark:hover:bg-gray-800">
              <FiUser />
              <span className="hidden sm:inline text-sm">Profile</span>
            </NavLink>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="md:hidden border-t dark:border-gray-100 bg-white dark:bg-gray-100">
          <div className="px-4 py-3 space-y-2">
            <Link to="/" onClick={() => setMobileOpen(false)} className="block px-2 py-2 rounded hover:bg-gray-100 dark:hover:bg-gray-800">Home</Link>

            <div>
              <div className="flex items-center justify-between px-2 py-2">
                <span className="font-medium">Categories</span>
              </div>
              <div className="mt-1 grid gap-1 grid-cols-2">
                {categories.map(cat => (
                  <button key={cat} onClick={() => chooseCategory(cat)} className="text-left px-2 py-2 rounded hover:bg-gray-100 dark:hover:bg-gray-800 text-sm">
                    {cat === 'all' ? 'All' : cat}
                  </button>
                ))}
              </div>
            </div>

            <Link to="/cart" onClick={() => setMobileOpen(false)} className="block px-2 py-2 rounded hover:bg-pink-100 dark:hover:bg-gray-800 flex items-center gap-2">
              <FiShoppingCart /> Cart
            </Link>

            <Link to="/profile" onClick={() => setMobileOpen(false)} className="block px-2 py-2 rounded hover:bg-gray-100 dark:hover:bg-gray-800 flex items-center gap-2">
              <FiUser /> Profile
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
