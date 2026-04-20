// src/pages/Home.jsx
import { useEffect, useState } from 'react';
import { useCart } from '../context/CartContext';

const Home = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const { addToCart } = useCart(); // Traemos la función del contexto

useEffect(() => {
  fetch('https://fakestoreapi.com/products')
    .then((res) => {
      if (!res.ok) throw new Error('Error en la red');
      return res.json();
    })
    .then((data) => {
      setProducts(data);
      setLoading(false); 
    })
    .catch((err) => {
      console.log(err);
      setLoading(false); 
    });
}, []);


  if (loading) return <p style={{ textAlign: 'center' }}>Cargando tienda...</p>;

  return (
    <main style={{ padding: '20px' }}>
      {/* Sección Hero */}
      <section style={{ backgroundColor: '#f4f4f4', padding: '40px', textAlign: 'center', marginBottom: '30px' }}>
        <h1>Bienvenido a nuestra Tienda</h1>
        <p>Los mejores productos a un clic de distancia.</p>
      </section>

      {/* Grilla de Productos */}
      <div style={{ 
        display: 'grid', 
        gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))', 
        gap: '20px' 
      }}>
        {products.map((product) => (
          <div key={product.id} style={{ 
            border: '1px solid #ddd', 
            borderRadius: '8px', 
            padding: '15px', 
            display: 'flex', 
            flexDirection: 'column',
            justifyContent: 'space-between'
          }}>
            <img 
              src={product.image} 
              alt={product.title} 
              style={{ width: '100%', height: '200px', objectFit: 'contain' }} 
            />
            <h3 style={{ fontSize: '1.1rem', margin: '10px 0' }}>{product.title}</h3>
            <p style={{ fontWeight: 'bold', color: '#2c3e50' }}>${product.price}</p>
            
            <button 
              onClick={() => addToCart(product)}
              style={{
                backgroundColor: '#007bff',
                color: 'white',
                border: 'none',
                padding: '10px',
                borderRadius: '5px',
                cursor: 'pointer'
              }}
            >
              Añadir al carrito
            </button>
          </div>
        ))}
      </div>
    </main>
  );
};

export default Home;
