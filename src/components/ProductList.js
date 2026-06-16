import React from 'react';
import Product from './Product';
import Title from './Title';
import { useTheme } from '../hooks/useTheme';
import { useProducts } from '../hooks/useProducts';

function ProductList() {
  const { isDark } = useTheme();
  const { products } = useProducts();

  return (
    <>
      {products.length > 0 ? (
        <div className={isDark ? 'py-5 bg-slate-900' : 'py-5 bg-slate-200'}>
          <div className="container">
            <div>
              <Title className="text-light" name="our" title="products" />
              <div className="row">
                {products.map((product) => (
                  <Product key={product.id} product={product} />
                ))}
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className={isDark ? 'py-5 bg-slate-900' : 'py-5 bg-slate-200'}>
          <div className="row">
            <div className="col-10 mx-auto text-center text-title text-primary">
              <text style={{ color: 'red' }}>Sorry, no results found!</text>
            </div>
            <div className="col-10 mx-auto text-center text-title text-primary">
              <text style={{ color: 'black' }}>
                Please check the spelling or try searching for something else
              </text>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default ProductList;

export default ProductList;
