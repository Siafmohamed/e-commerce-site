import React, { createContext, useState, useCallback, useMemo } from 'react';
import { storeProducts, detailProduct } from '../data';

export const ProductContext = createContext();

export const ProductProvider = ({ children }) => {
  const [products, setProducts] = useState([]);
  const [selectedProduct, setSelectedProduct] = useState(detailProduct);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalProduct, setModalProduct] = useState(detailProduct);

  // Initialize products on mount
  React.useEffect(() => {
    setProducts(storeProducts.map(item => ({ ...item })));
  }, []);

  // Handle showing product details
  const handleDetail = useCallback((id) => {
    const product = products.find(item => item.id === id);
    if (product) {
      setSelectedProduct(product);
    }
  }, [products]);

  // Open modal with product
  const openModal = useCallback((id) => {
    const product = products.find(item => item.id === id);
    if (product) {
      setModalProduct(product);
      setIsModalOpen(true);
    }
  }, [products]);

  // Close modal
  const closeModal = useCallback(() => {
    setIsModalOpen(false);
  }, []);

  // Filter products by search term
  const filterProducts = useCallback((searchTerm) => {
    const lowerTerm = searchTerm.toLowerCase();
    const filtered = storeProducts.filter(item =>
      item.title.toLowerCase().includes(lowerTerm) ||
      item.info.toLowerCase().includes(lowerTerm)
    );
    setProducts(filtered.map(item => ({ ...item })));
  }, []);

  // Memoize the value to prevent unnecessary re-renders
  const value = useMemo(
    () => ({
      products,
      selectedProduct,
      isModalOpen,
      modalProduct,
      handleDetail,
      openModal,
      closeModal,
      filterProducts
    }),
    [products, selectedProduct, isModalOpen, modalProduct, handleDetail, openModal, closeModal, filterProducts]
  );

  return (
    <ProductContext.Provider value={value}>
      {children}
    </ProductContext.Provider>
  );
};
