import { createSlice, createSelector } from '@reduxjs/toolkit';

const initialState = {
  items: {}, // { [id]: { product, quantity } }
};

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    addToCart(state, action) {
      const product = action.payload;
      const id = product.id;
      if (!state.items[id]) {
        state.items[id] = { product, quantity: 1 };
      } else {
        state.items[id].quantity += 1;
      }
    },
    removeFromCart(state, action) {
      const id = action.payload;
      delete state.items[id];
    },
    updateQuantity(state, action) {
      const { id, quantity } = action.payload;
      if (state.items[id]) {
        state.items[id].quantity = quantity;
        if (quantity <= 0) {
          delete state.items[id];
        }
      }
    },
    clearCart(state) {
      state.items = {};
    },
  },
});

export const { addToCart, removeFromCart, updateQuantity, clearCart } =
  cartSlice.actions;

export const selectCartItemsObj = (state) => state.cart.items;

export const selectCartItems = createSelector(
  [selectCartItemsObj],
  (itemsObj) => Object.values(itemsObj)
);

export const selectCartCount = createSelector([selectCartItems], (items) =>
  items.reduce((sum, item) => sum + item.quantity, 0)
);

export const selectCartTotal = createSelector([selectCartItems], (items) =>
  items.reduce((sum, item) => sum + item.product.price * item.quantity, 0)
);

export default cartSlice.reducer;
