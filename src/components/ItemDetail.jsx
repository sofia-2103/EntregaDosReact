// src/components/ItemDetail.jsx
import React from "react";
import ItemCount from "./ItemCount";

const ItemDetail = ({ producto }) => {
  return (
    <div style={{ maxWidth: "400px", margin: "0 auto", border: "1px solid #ccc", padding: "20px", borderRadius: "10px" }}>
      <img src={producto.imagen} alt={producto.nombre} width="100%" />
      <h2>{producto.nombre}</h2>
      <p>Precio: ${producto.precio}</p>
      <p>Categoría: {producto.categoria}</p>
      <ItemCount stock={10} inicial={1} />
    </div>
  );
};

export default ItemDetail;
