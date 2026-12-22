import { addToCart, removeFromCart, updateQuantity, clearCart } from '../slices/cartSlice';

export const addItemToCart = (product) => (dispatch) => {
  dispatch(addToCart(product));
};

export const removeItemFromCart = (productId) => (dispatch) => {
  dispatch(removeFromCart(productId));
};

export const changeCartQuantity = (productId, quantity) => (dispatch) => {
  dispatch(updateQuantity({ productId, quantity }));
};

export const resetCart = () => (dispatch) => {
  dispatch(clearCart());
};
