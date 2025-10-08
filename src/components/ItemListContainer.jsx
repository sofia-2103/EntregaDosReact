import React, { useState, useEffect } from 'react';
import ItemList from './ItemList';
import { useParams } from 'react-router-dom';

const productosBase = [
  { id: 1, nombre: 'Remera básica', precio: 5000, categoria: 'ropa', imagen: 'https://via.placeholder.com/200' },
  { id: 2, nombre: 'Zapatillas urbanas', precio: 12000, categoria: 'calzado', imagen: 'https://via.placeholder.com/200' },
  { id: 3, nombre: 'Pantalón jogger', precio: 8000, categoria: 'ropa', imagen: 'https://via.placeholder.com/200' },
  { id: 4, nombre: 'Gorra deportiva', precio: 3000, categoria: 'accesorios', imagen: 'https://via.placeholder.com/200' },
];

const ItemListContainer = ({ greeting }) => {
  const [productos, setProductos] = useState([]);
  const { categoriaId } = useParams();

  useEffect(() => {
    const getProductos = new Promise((resolve) => {
      setTimeout(() => {
        resolve(productosBase);
      }, 1000);
    });

    getProductos.then((res) => {
      if (categoriaId) {
        setProductos(res.filter((prod) => prod.categoria === categoriaId));
      } else {
        setProductos(res);
      }
    });
  }, [categoriaId]);

  return (
    <div>
      <h2>{greeting}</h2>
      <ItemList productos={productos} />
    </div>
  );
};

export default ItemListContainer;
