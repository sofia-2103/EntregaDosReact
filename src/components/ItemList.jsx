import React from 'react';
import Item from './Item';

const ItemList = ({ productos }) => {
  return (
    <div className="item-list" style={{ display: 'flex', flexWrap: 'wrap', gap: '20px', justifyContent: 'center' }}>
      {productos.map((prod) => (
        <Item
          key={prod.id}
          id={prod.id}
          nombre={prod.nombre}
          precio={prod.precio}
          imagen={prod.imagen}
          categoria={prod.categoria}
        />
      ))}
    </div>
  );
};

export default ItemList;
