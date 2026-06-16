import React from 'react'
import Title from '../Title';
import CartColumns from './CartColumns';
import EmptyCart from './EmptyCart';
import CartList from './CartList';
import CartTotals from "./CartTotals";
import { useCart } from '../../hooks/useCart';
import { useHistory } from 'react-router-dom';

function Cart() {
  const { items } = useCart();
  const history = useHistory();

  if (items.length === 0) {
    return (
      <div className='h-full'>
        <EmptyCart />
      </div>
    );
  }

  return (
    <section>
      <div className='h-full'>
        <Title name="your" title="cart" />
        <CartColumns />
        <CartList />
        <CartTotals history={history} />
      </div>
    </section>
  );
}

export default Cart;
