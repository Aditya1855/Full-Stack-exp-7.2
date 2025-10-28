import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { removeItem, updateQuantity } from '../features/cart/cartSlice';

function Cart() {
  const dispatch = useDispatch();
  
  // Use useSelector to get the cart items from the global state
  const cartItems = useSelector((state) => state.cart.items);

  // Calculate the total price
  const total = cartItems.reduce((acc, item) => acc + (item.price * item.quantity), 0);

  const handleQuantityChange = (id, newQuantity) => {
    const quantity = Math.max(0, parseInt(newQuantity, 10));
    dispatch(updateQuantity({ id, quantity }));
  };

  return (
    <div className="cart">
      <h2>Shopping Cart</h2>
      {cartItems.length === 0 ? (
        <p>Your cart is empty.</p>
      ) : (
        <>
          {cartItems.map((item) => (
            <div key={item.id} className="cart-item">
              <span>{item.name} (${item.price.toFixed(2)})</span>
              <input
                type="number"
                min="0"
                value={item.quantity}
                onChange={(e) => handleQuantityChange(item.id, e.target.value)}
              />
              <button onClick={() => dispatch(removeItem(item.id))}>
                Remove
              </button>
            </div>
          ))}
          <h3>Total: ${total.toFixed(2)}</h3>
        </>
      )}
    </div>
  );
}

export default Cart;