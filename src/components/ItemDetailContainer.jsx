// src/components/ItemDetailContainer.jsx
import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { productos } from "../data/productos";
import ItemDetail from "./ItemDetail";

const ItemDetailContainer = () => {
  const [producto, setProducto] = useState(null);
  const { itemId } = useParams();

  useEffect(() => {
    const getProducto = new Promise((resolve) => {
      setTimeout(() => {
        resolve(productos.find((p) => p.id === parseInt(itemId)));
      }, 800);
    });

    getProducto.then((res) => setProducto(res));
  }, [itemId]);

  return (
    <div style={{ padding: "20px", textAlign: "center" }}>
      {producto ? <ItemDetail producto={producto} /> : <p>Cargando producto...</p>}
    </div>
  );
};

export default ItemDetailContainer;
