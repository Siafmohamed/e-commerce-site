import React, { useMemo } from 'react'
import styled from 'styled-components';
import { Link } from 'react-router-dom';
import PropTypes from 'prop-types';
import { useTheme } from '../hooks/useTheme';
import { useCart } from '../hooks/useCart';
import { useProducts } from '../hooks/useProducts';

function Product({ product }) {
  const { id, title, img, price } = product;
  const { isDark } = useTheme();
  const { items: cartItems, addItem } = useCart();
  const { handleDetail, openModal } = useProducts();

  // Check if item is in cart
  const isInCart = useMemo(() => {
    return cartItems.some(item => item.id === id);
  }, [cartItems, id]);

  const handleAddToCart = () => {
    addItem(product);
    openModal(id);
  };

  return (
    <ProducrWrapper className="col-9 mx-auto col-md-6 col-lg-3 my-3">
      <div className={isDark ? "card bg-dark" : "card"}>
        <div className="img-container p-5" onClick={() => handleDetail(id)}>
          <Link to="/details">
            <img src={img} alt="product" className="card-img-top" />
          </Link>
          <button 
            className="cart-btn" 
            disabled={isInCart}
            onClick={handleAddToCart}
          >
            {isInCart ? (
              <p className="text-capitalize mb-0">in Cart</p>
            ) : (
              <i className="fas fa-cart-plus" />
            )}
          </button>
        </div>
        <div className={isDark ? "card-footer d-flex justify-content-between bg-dark" : "card-footer d-flex justify-content-between"}>
          <p className={isDark ? "align-self-center mb-0 text-light" : "align-self-center mb-0"}>
            {title}
          </p>
          <h5 className={isDark ? "text-primary font-italic mb-0" : "text-blue font-italic mb-0"}>
            <span className="mr-1">$</span>
            {price}
          </h5>
        </div>
      </div>
    </ProducrWrapper>
  );
}

Product.propTypes = {
  product: PropTypes.shape({
    id: PropTypes.number,
    img: PropTypes.string,
    title: PropTypes.string,
    price: PropTypes.number,
  }).isRequired
};

const ProducrWrapper = styled.div`
  .card {
    border-color: transparent;
    transition: all 1s linear;
  }
  .card-footer {
    background: transparent;
    border-top: transparent;
    transition: all 1s linear;
  }
  &:hover {
    .card {
      border: 0.04rem solid rgba(0, 0, 0, 0.2);
      box-shadow: 2px 2px 5px 0px rgba(0, 0, 0, 0.2);
    }
    .card-footer {
      background: rgba(247, 247, 247);
    }
  }
  .img-container {
    position: relative;
    overflow: hidden;
  }
  .card-img-top {
    transition: all 1s linear;
  }
  .img-container:hover .card-img-top {
    transform: scale(1.2);
  }
  .cart-btn {
    position: absolute;
    bottom: 0;
    right: 0;
    padding: 0.2rem 0.4rem;
    background: var(--lightBlue);
    color: var(--mainWhite);
    font-size: 1.4rem;
    border-radius: 0.5rem 0 0 0;
    transform: translate(100%, 100%);
    transition: all 1s linear;
  }
  .img-container:hover .cart-btn {
    transform: translate(0, 0);
  }
  .cart-btn:hover {
    color: var(--mainBlue);
    cursor: pointer;
  }
`;

export default Product;