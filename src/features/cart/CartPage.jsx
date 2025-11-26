import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import {
  selectCartItems,
  selectCartTotal,
  removeFromCart,
  updateQuantity,
} from './cartSlice';

function CartPage() {
  const dispatch = useDispatch();
  const items = useSelector(selectCartItems);
  const total = useSelector(selectCartTotal);

  const handleQuantityChange = (id, value) => {
    const quantity = Number(value);
    if (Number.isNaN(quantity)) return;
    dispatch(updateQuantity({ id, quantity }));
  };

  if (items.length === 0) {
    return <p>Your cart is empty.</p>;
  }

  return (
    <div className="space-y-4">
      <h1 className="text-lg font-semibold">Your Cart</h1>
      <div className="space-y-3">
        {items.map(({ product, quantity }) => (
          <div
            key={product.id}
            className="border rounded p-3 flex gap-3 items-center justify-between"
          >
            <div className="flex gap-3 items-center">
              <img
                src={product.image}
                alt={product.title}
                className="h-16 w-16 object-contain"
              />
              <div>
                <p className="text-sm font-semibold">{product.title}</p>
                <p className="text-sm font-bold">${product.price.toFixed(2)}</p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <input
                type="number"
                min="0"
                value={quantity}
                onChange={(e) =>
                  handleQuantityChange(product.id, e.target.value)
                }
                className="w-16 border px-2 py-1 rounded text-sm"
              />
              <button
                onClick={() => dispatch(removeFromCart(product.id))}
                className="text-xs border rounded px-2 py-1"
              >
                Remove
              </button>
            </div>
          </div>
        ))}
      </div>
      <div className="flex justify-end">
        <p className="text-lg font-semibold">
          Total: ${total.toFixed(2)}
        </p>
      </div>
    </div>
  );
}

export default CartPage;
