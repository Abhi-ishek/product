import React, { useCallback } from 'react';
import { Link } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { addToCart } from '../features/cart/cartSlice';

function ProductCard({ product }) {
  const dispatch = useDispatch();

  const handleAddToCart = useCallback(() => {
    dispatch(addToCart(product));
  }, [dispatch, product]);

  return (
    <div className="border rounded-lg p-3 flex flex-col justify-between">
      <Link to={`/product/${product.id}`} className="flex-1">
        <img
          src={product.image}
          alt={product.title}
          className="h-40 w-full object-contain mb-2"
        />
        <h3 className="text-sm font-semibold line-clamp-2 mb-1">
          {product.title}
        </h3>
        <p className="font-bold text-sm">${product.price.toFixed(2)}</p>
      </Link>
      <button
        onClick={handleAddToCart}
        className="mt-2 text-sm border rounded px-3 py-1">
        Add to Cart
      </button>
    </div>
  );
}

export default React.memo(ProductCard);
