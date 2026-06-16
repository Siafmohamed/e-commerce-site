import React, { useMemo } from 'react'
import { Link } from 'react-router-dom';
import { ButtonContainer } from './Button';
import { useTheme } from '../hooks/useTheme';
import { useProducts } from '../hooks/useProducts';
import { useCart } from '../hooks/useCart';

function Details() {
  const { isDark } = useTheme();
  const { selectedProduct, openModal } = useProducts();
  const { items: cartItems, addItem } = useCart();
  const { id, company, img, info, price, title } = selectedProduct;

  // Check if item is in cart
  const isInCart = useMemo(() => {
    return cartItems.some(item => item.id === id);
  }, [cartItems, id]);

  const handleAddToCart = () => {
    addItem(selectedProduct);
    openModal(id);
  };

  return (
    <div className={isDark ? "container py-5 bg-slate-900" : "container py-5 "}>
      {/* title */}
      <div className="row">
        <div className={isDark ? "col-10 mx-auto text-center text-slanted text-primary my-5" : "col-10 mx-auto text-center text-slanted text-blue my-5"}>
          <h1>{title}</h1>
        </div>
      </div>
      {/* end of title */}
      {/* product info */}
      <div className="row">
        <div className="col-10 mx-auto col-md-6 my-3 text-capitalize">
          <img src={img} className="img-fluid" alt="product" />
        </div>
        {/* product text */}
        <div className={isDark ? "col-10 mx-auto col-md-6 my-3 text-capitalize text-light" : "col-10 mx-auto col-md-6 my-3 text-capitalize"}>
          <h2>model:{title}</h2>
          <h4 className={isDark ? "text-title text-uppercase text-white mt-3 mb-2" : "text-title text-uppercase text-muted mt-3 mb-2"}>
            made by: <span className="text-uppercase">{company}</span>
          </h4>
          <h4 className={isDark ? "text-primary" : "text-blue"}>
            <strong>
              Price : <span>$</span>{price}
            </strong>
          </h4>
          <p className={isDark ? "text-capitalize font-weight-bold mt-3 mb-0 text-info" : "text-capitalize font-weight-bold mt-3 mb-0"}>
            some info about product
          </p>
          <p className={isDark ? "lead text-light" : "text-muted lead"}>
            {info}
          </p>
          {/* buttons */}
          <div>
            <Link to="/">
              <ButtonContainer>
                back to products
              </ButtonContainer>
            </Link>
            <ButtonContainer 
              cart 
              disabled={isInCart}
              onClick={handleAddToCart}
            >
              {isInCart ? "inCart" : "add to cart"}
            </ButtonContainer>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Details;
