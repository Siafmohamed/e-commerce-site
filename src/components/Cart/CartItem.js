import React from 'react'
import { useTheme } from '../../hooks/useTheme';
import { useCart } from '../../hooks/useCart';

export default function CartItem({ item }) {
  const { id, title, img, price, total, count } = item;
  const { isDark } = useTheme();
  const { increment, decrement, removeItem } = useCart();

  return (
    <div className="row my-2 text-capitalize text-center">
      <div className="col-10 mx-auto col-lg-2">
        <img src={img} style={{ width: "5rem", height: "5rem" }} className="img-fluid" alt="product" />
      </div>
      <div className={isDark ? "col-10 mx-auto col-lg-2 text-light" : "col-10 mx-auto col-lg-2"}>
        <span className={isDark ? "d-lg-none text-light" : "d-lg-none"}>product : </span>{title}
      </div>
      <div className={isDark ? "col-10 mx-auto col-lg-2 text-light" : "col-10 mx-auto col-lg-2"}>
        <span className={isDark ? "d-lg-none text-light" : "d-lg-none"}>price : </span>{price}
      </div>
      <div className="col-10 mx-auto col-lg-2 my-2 my-lg-2-0">
        <div className="d-flex justify-content-center">
          <div>
            <span className={isDark ? "btn btn-light mx-1 text-black" : "btn btn-black mx-1"} onClick={() => decrement(id)}>-</span>
            <span className={isDark ? "btn btn-light mx-1 text-black" : "btn btn-black mx-1"}>{count}</span>
            <span className={isDark ? "btn btn-light mx-1 text-black" : "btn btn-black mx-1"} onClick={() => increment(id)}>+</span>
          </div>
        </div>
      </div>
      <div className={isDark ? "col-10 mx-auto col-lg-2 text-light" : "col-10 mx-auto col-lg-2"}>
        <div className="cart-icon" onClick={() => removeItem(id)}>
          <i className="fas fa-trash"></i>
        </div>
      </div>
      <div className={isDark ? "col-10 mx-auto col-lg-2 text-light" : "col-10 mx-auto col-lg-2"}>
        <strong>item total : $ {total}</strong>
      </div>
    </div>
  );
}
