import React from 'react';
import { useDispatch } from 'react-redux';
import { addItem } from '../features/cart/cartSlice';

// Hardcoded product list
const products = [
  { id: 1, name: 'Laptop', price: 999.00 },
  { id: 2, name: 'Wireless Mouse', price: 49.00 },
  { id: 3, name: 'Keyboard', price: 89.00 },
  { id: 4, name: 'Monitor', price: 299.00 },
];

function ProductList() {
  const dispatch = useDispatch();

  const handleAddToCart = (product) => {
    dispatch(addItem(product));
  };

  return (
    <div className="product-list">
      <h2>Products</h2>
      {products.map((product) => (
        <div key={product.id} className="product-item">
          <span>{product.name} - ${product.price.toFixed(2)}</span>
          <button onClick={() => handleAddToCart(product)}>
            Add to Cart
          </button>
        </div>
      ))}
    </div>
  );
}

export default ProductList;