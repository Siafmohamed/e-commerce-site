import React from 'react';
import { Link } from 'react-router-dom';
import { useTheme } from '../../hooks/useTheme';
import { useCart } from '../../hooks/useCart';

export default function CartTotals({ history }) {
  const { isDark } = useTheme();
  const { cartTotals, clearCart } = useCart();

  const handleClearCart = () => {
    clearCart();
    history.push('/');
  };

  return (
    <div className="container">
      <div className="row">
        <div className="col-10 mt-2 ml-sm-5 ml-md-auto col-sm-8 text-capitalize text-right">
          <Link to="/">
            <button
              className="btn btn-outline-danger text-uppercase mb-3 px-5"
              type="button"
              onClick={handleClearCart}
            >
              clear cart
            </button>
          </Link>
          <h5>
            <span className={isDark ? "text-title text-light" : "text-title"}>subtotal :</span>
            <strong className={isDark ? " text-light" : "text-black"}>${cartTotals.subtotal}</strong>
          </h5>
          <h5>
            <span className={isDark ? "text-title text-light" : "text-title"}>tax :</span>
            <strong className={isDark ? " text-light" : "text-black"}>${cartTotals.tax}</strong>
          </h5>
          <h5>
            <span className={isDark ? "text-title text-light" : "text-title"}>total :</span>
            <strong className={isDark ? " text-light" : "text-black"}>${cartTotals.total}</strong>
          </h5>
        </div>
      </div>
    </div>
  );
}
