import React from 'react';

const CartWidget = () => {
  return (
    <div className="cart-widget" style={{ display: 'flex', alignItems: 'center' }}>
      <span style={{ fontSize: '1.5rem', marginRight: '5px' }}>🛒</span>
      <span>3</span> {/* simulamos 3 productos en el carrito */}
    </div>
  );
};

export default CartWidget;
