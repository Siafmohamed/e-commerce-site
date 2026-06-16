import React from 'react'
import styled from 'styled-components';
import { ButtonContainer } from './Button';
import { Link } from 'react-router-dom';
import { useTheme } from '../hooks/useTheme';
import { useProducts } from '../hooks/useProducts';

function Modal() {
  const { isDark } = useTheme();
  const { isModalOpen, closeModal, modalProduct } = useProducts();
  const { img, title, price } = modalProduct;

  if (!isModalOpen) {
    return null;
  }

  return (
    <ModalContainer>
      <div className="container">
        <div className="row">
          <div
            id="modal"
            className={isDark ? "col-8 mx-auto col-md-6 col-lg-4 text-capitalize text-center p-5 bg-dark" : "col-8 mx-auto col-md-6 col-lg-4 text-capitalize text-center p-5"}
          >
            <h5 className={isDark ? "text-white" : ""}>item added to the cart</h5>
            <img src={img} className="img-fluid" alt="product" />
            <h5 className={isDark ? "text-light" : ""}>{title}</h5>
            <h5 className={isDark ? "text-light" : "text-muted"}>price : $ {price}</h5>
            <Link to='/'>
              <ButtonContainer onClick={closeModal}>
                continue shopping
              </ButtonContainer>
            </Link>
            <Link to='/cart'>
              <ButtonContainer cart onClick={closeModal}>
                go to cart
              </ButtonContainer>
            </Link>
          </div>
        </div>
      </div>
    </ModalContainer>
  );
}

const ModalContainer = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.3);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
  
  #modal {
    background: var(--mainWhite);
  }
`;

export default Modal;