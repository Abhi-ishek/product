import React, { useEffect, useCallback } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useParams } from 'react-router-dom';
import {
  loadProductById,
  selectSelectedProduct,
  selectSelectedStatus,
  clearSelectedProduct,
} from './productsSlice';
import { addToCart } from '../cart/cartSlice';

function ProductDetails() {
  const { id } = useParams();
  const dispatch = useDispatch();
  const product = useSelector(selectSelectedProduct);
  const status = useSelector(selectSelectedStatus);

  useEffect(() => {
    dispatch(loadProductById(id));
    return () => {
      dispatch(clearSelectedProduct());
    };
  }, [dispatch, id]);

  const handleAdd = useCallback(() => {
    if (product) dispatch(addToCart(product));
  }, [dispatch, product]);

  if (status === 'loading' || !product) {
    return <p>Loading product...</p>;
  }

  if (status === 'failed') {
    return <p>Failed to load product.</p>;
  }

  return (
    <div className="grid gap-6 md:grid-cols-2">
      <div className="flex justify-center items-center">
        <img
          src={product.image}
          alt={product.title}
          className="max-h-80 object-contain"
        />
      </div>
      <div className="space-y-3">
        <h1 className="text-xl font-semibold">{product.title}</h1>
        <p className="font-bold text-lg">${product.price.toFixed(2)}</p>
        <p className="text-sm">
          <span className="font-semibold">Category: </span>
          {product.category}
        </p>
        {product.rating && (
          <p className="text-sm">
            <span className="font-semibold">Rating: </span>
            {product.rating.rate} ({product.rating.count} reviews)
          </p>
        )}
        <p className="text-sm">{product.description}</p>

        <button
          onClick={handleAdd}
          className="mt-3 border rounded px-4 py-2 text-sm"
        >
          Add to Cart
        </button>
      </div>
    </div>
  );
}

export default ProductDetails;
