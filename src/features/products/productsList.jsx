import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import {
  loadProducts,
  selectFilteredProducts,
  selectProductsStatus,
  selectProductsError,
  setSearch,
  setCategory,
  selectSearch,
  selectCategory,
} from './productsSlice';
import ProductCard from '../../components/ProductCard';
import SearchFilterBar from '../../components/SearchFilterBar';

function ProductsList() {
  const dispatch = useDispatch();
  const products = useSelector(selectFilteredProducts);
  const status = useSelector(selectProductsStatus);
  const error = useSelector(selectProductsError);
  const search = useSelector(selectSearch);
  const category = useSelector(selectCategory);

  useEffect(() => {
    if (status === 'idle') {
      dispatch(loadProducts());
    }
  }, [status, dispatch]);

  const handleSearchChange = (value) => {
    dispatch(setSearch(value));
  };

  const handleCategoryChange = (value) => {
    dispatch(setCategory(value));
  };

  return (
    <div className="space-y-4">
      <SearchFilterBar
        search={search}
        category={category}
        onSearchChange={handleSearchChange}
        onCategoryChange={handleCategoryChange}
      />

      {status === 'loading' && <p>Loading products...</p>}
      {status === 'failed' && <p>Error: {error}</p>}

      {status === 'succeeded' && (
        <div className="grid gap-4 grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
          {products.length === 0 && <p>No products found.</p>}
        </div>
      )}
    </div>
  );
}

export default ProductsList;
