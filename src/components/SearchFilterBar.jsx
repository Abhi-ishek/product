import React, { useMemo } from 'react';
import { useSelector } from 'react-redux';
import { selectAllProducts } from '../features/products/productsSlice';

function SearchFilterBar({ search, category, onSearchChange, onCategoryChange }) {
  const products = useSelector(selectAllProducts);

  const categories = useMemo(() => {
    const set = new Set(products.map((p) => p.category));
    return ['all', ...Array.from(set)];
  }, [products]);

  return (
    <div className="flex flex-col sm:flex-row gap-3 items-start sm:items-center justify-between">
      <input
        type="text"
        value={search}
        onChange={(e) => onSearchChange(e.target.value)}
        placeholder="Search products..."
        className="border px-3 py-2 rounded w-full sm:w-1/2"
      />

      <select
        value={category}
        onChange={(e) => onCategoryChange(e.target.value)}
        className="border px-3 py-2 rounded"
      >
        {categories.map((cat) => (
          <option key={cat} value={cat}>
            {cat === 'all' ? 'All categories' : cat}
          </option>
        ))}
      </select>
    </div>
  );
}

export default React.memo(SearchFilterBar);
