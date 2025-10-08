import React from 'react';
import { Link } from 'react-router-dom';

const Item = ({ id, nombre, precio, imagen, categoria }) => {
  return (
    <div className="item" style={{ border: '1px solid #ddd', padding: 10, borderRadius: 10, width: 200 }}>
      <img src={imagen} alt={nombre} style={{ width: '100%', borderRadius: 10 }} />
      <h3>{nombre}</h3>
      <p>Categoría: {categoria}</p>
      <p>Precio: ${precio}</p>
      <Link to={`/detalle/${id}`}>
        <button>Ver detalle</button>
      </Link>
    </div>
  );
};

export default Item;
