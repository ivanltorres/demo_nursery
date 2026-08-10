import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import './ProductList.css';
import { addItem } from '../../redux/CartSlice';
import CartItem from '../CartItem/CartItem';

// a. Al menos 6 plantas únicas, agrupadas en al menos 3 categorías (b),
//    cada una con miniatura, nombre y precio.
const plantsArray = [
  {
    category: 'Plantas purificadoras de aire',
    plants: [
      {
        name: 'Sansevieria (Lengua de suegra)',
        image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTv9WPRJ7XRZ_jAQLERS7FCwTUyQBkrabfYq0ivO8b11uYXDDfavToGy-0&s=10',
        cost: '$28000',
      },
      {
        name: 'Espatifilo',
        image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT0XsGWLOk6J2mQKtTKUL7i9fPdYeoxMF1iKgZDG3QKQj3m88ishtVt1Hvd&s=10',
        cost: '$17000',
      },
      {
        name: 'Potos',
        image: 'https://www.hola.com/horizon/original_aspect_ratio/a57025912008-1-adobestock1228183385.jpg',
        cost: '$22000',
      },
    ],
  },
  {
    category: 'Plantas aromáticas',
    plants: [
      {
        name: 'Lavanda',
        image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSPPAVEbLzOklf00EAaRqelVHEuE1wz6BO7Ncjz0RzyLaijSThAEDewd1k8&s=10',
        cost: '$34000',
      },
      {
        name: 'Romero',
        image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQbx057cQsPcgLHURlt02igZXRCM5mZL5rHrZbAHyDdBKEfwXVpXb185gmW&s=10',
        cost: '$12000',
      },
      {
        name: 'Menta',
        image: 'https://mamabruja.com/wp-content/uploads/2018/05/menta.jpg',
        cost: '$10000',
      },
    ],
  },
  {
    category: 'Plantas de interior decorativas',
    plants: [
      {
        name: 'Ficus Lyrata',
        image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT95Y3l1vn6jBjqjDQjpPrZ2KkgyeASK8KTAR5ucflVrMQobkrPWcpgSag&s=10',
        cost: '$25000',
      },
      {
        name: 'Monstera Deliciosa',
        image: 'https://static.wixstatic.com/media/be2beb_b1c4763e8adc4c81a2d04e55bcc33d03~mv2.webp/v1/fill/w_522,h_696,al_c,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/be2beb_b1c4763e8adc4c81a2d04e55bcc33d03~mv2.webp',
        cost: '$45000',
      },
      {
        name: 'Cactus Ornamental',
        image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT4CI7v-XaeyUojTlrAWwmXKvDTtSceGItZi7cXteBjE8K1YlSbTYwUG_U&s=10',
        cost: '$16000',
      },
    ],
  },
];

function ProductList({ onHomeClick }) {
  const [showCart, setShowCart] = useState(false);
  const [addedToCart, setAddedToCart] = useState({});

  const dispatch = useDispatch();
  const cartItems = useSelector((state) => state.cart.items);

  // e. Número total de artículos en el carrito, mostrado dinámicamente en el icono.
  const totalCartItems = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  // c.I y c.II - agrega el producto al carrito y desactiva el botón correspondiente.
  const handleAddToCart = (plant) => {
    dispatch(addItem(plant));
    setAddedToCart((prevState) => ({
      ...prevState,
      [plant.name]: true,
    }));
  };

  const handlePlantsClick = (e) => {
    e.preventDefault();
    setShowCart(false);
  };

  const handleCartClick = (e) => {
    e.preventDefault();
    setShowCart(true);
  };

  const handleHomeClick = (e) => {
    e.preventDefault();
    onHomeClick();
  };

  const handleContinueShopping = (e) => {
    if (e) e.preventDefault();
    setShowCart(false);
  };

  return (
    <div className="product-list-page">
      {/* d. Barra de navegación presente tanto en el listado como en el carrito,
             con enlaces a inicio, plantas y carrito. */}
      <nav className="navbar">
        <div className="navbar-title">Paradise Nursery</div>
        <div className="navbar-links">
          <a href="/" onClick={handleHomeClick}>
            Inicio
          </a>
          <a href="/" onClick={handlePlantsClick}>
            Plantas
          </a>
          <a href="/" className="cart-link" onClick={handleCartClick}>
            🛒 Carrito
            <span className="cart-count">{totalCartItems}</span>
          </a>
        </div>
      </nav>

      {!showCart ? (
        <div className="product-grid-container">
          <h1>Nuestras Plantas</h1>
          {plantsArray.map((categoryGroup) => (
            <div className="category-section" key={categoryGroup.category}>
              <h2 className="category-title">{categoryGroup.category}</h2>
              <div className="product-grid">
                {categoryGroup.plants.map((plant) => (
                  <div className="product-card" key={plant.name}>
                    <img className="product-image" src={plant.image} alt={plant.name} />
                    <h3 className="product-name">{plant.name}</h3>
                    <p className="product-cost">{plant.cost}</p>
                    <button
                      className="add-to-cart-button"
                      disabled={addedToCart[plant.name]}
                      onClick={() => handleAddToCart(plant)}
                    >
                      {addedToCart[plant.name] ? 'Agregado' : 'Agregar al carrito'}
                    </button>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      ) : (
        <CartItem onContinueShopping={handleContinueShopping} />
      )}
    </div>
  );
}

export default ProductList;
