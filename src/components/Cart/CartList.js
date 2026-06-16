import React from 'react';
import CartItem from './CartItem';
import { useCart } from '../../hooks/useCart';

export default function CartList() {
  const { items } = useCart();

  return (
    <div className="container-fluid">
      {items.map((item) => (
        <CartItem key={item.id} item={item} />
      ))}
    </div>
  );
}
