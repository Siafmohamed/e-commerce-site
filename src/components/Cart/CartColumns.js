import React from 'react';
import { useTheme } from '../../hooks/useTheme';

export default function CartColumns() {
  const { isDark } = useTheme();

  return (
    <div className="container-fluid text-center d-none d-lg-block">
      <div className="row">
        <div className="col-10 mx-auto col-lg-2">
          <p className={isDark ? "text-uppercase text-light" : "text-uppercase"}>products</p>
        </div>
        <div className="col-10 mx-auto col-lg-2">
          <p className={isDark ? "text-uppercase text-light" : "text-uppercase"}>name of product</p>
        </div>
        <div className="col-10 mx-auto col-lg-2">
          <p className={isDark ? "text-uppercase text-light" : "text-uppercase"}>price</p>
        </div>
        <div className="col-10 mx-auto col-lg-2">
          <p className={isDark ? "text-uppercase text-light" : "text-uppercase"}>quantity</p>
        </div>
        <div className="col-10 mx-auto col-lg-2">
          <p className={isDark ? "text-uppercase text-light" : "text-uppercase"}>remove</p>
        </div>
        <div className="col-10 mx-auto col-lg-2">
          <p className={isDark ? "text-uppercase text-light" : "text-uppercase"}>total</p>
        </div>
      </div>
    </div>
  );
}
