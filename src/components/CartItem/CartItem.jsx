import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import './CartItem.css';
import { removeItem, updateQuantity } from '../../redux/CartSlice';

function CartItem({ onContinueShopping }) {
  const cart = useSelector((state) => state.cart.items);
  const dispatch = useDispatch();

  // I. Total del carrito de todas las plantas.
  const calculateTotalAmount = () => {
    return cart
      .reduce((total, item) => total + parseFloat(item.cost.substring(1)) * item.quantity, 0)
      .toFixed(2);
  };

  // II. Costo total de cada planta en el carrito (precio unitario x cantidad).
  const calculateTotalCost = (item) => {
    return (parseFloat(item.cost.substring(1)) * item.quantity).toFixed(2);
  };

  // IV. Aumentar la cantidad, actualizando el carrito correctamente.
  const handleIncrement = (item) => {
    dispatch(updateQuantity({ name: item.name, quantity: item.quantity + 1 }));
  };

  // IV. Disminuir la cantidad, actualizando el carrito correctamente
  //     (si llega a 0 se elimina el artículo).
  const handleDecrement = (item) => {
    if (item.quantity > 1) {
      dispatch(updateQuantity({ name: item.name, quantity: item.quantity - 1 }));
    } else {
      dispatch(removeItem(item.name));
    }
  };

  // V. Botón eliminar para cada artículo, para quitarlo del carrito.
  const handleRemove = (item) => {
    dispatch(removeItem(item.name));
  };

  // VI. Botón de pago que muestra "Próximamente".
  const handleCheckoutShopping = () => {
    alert('Próximamente');
  };

  // VII. Botón de continuar comprando, enlaza de vuelta al listado de productos.
  const handleContinueShopping = (e) => {
    e.preventDefault();
    if (onContinueShopping) {
      onContinueShopping(e);
    }
  };

  return (
    <div className="cart-page">
      <h2 className="cart-title">Carrito de Compras</h2>

      {/* I. Total del carrito */}
      <h3 className="cart-total-amount">Total: ${calculateTotalAmount()}</h3>

      {cart.length === 0 ? (
        <p className="empty-cart-message">Tu carrito está vacío.</p>
      ) : (
        <div className="cart-items-list">
          {cart.map((item) => (
            <div className="cart-item" key={item.name}>
              {/* III. Miniatura, nombre y precio unitario de cada planta */}
              <img className="cart-item-thumbnail" src={item.image} alt={item.name} />
              <div className="cart-item-details">
                <h3 className="cart-item-name">{item.name}</h3>
                <p className="cart-item-unit-price">Precio unitario: {item.cost}</p>

                {/* IV. Botones para aumentar y disminuir cantidad */}
                <div className="cart-item-quantity">
                  <button
                    className="quantity-button"
                    onClick={() => handleDecrement(item)}
                  >
                    -
                  </button>
                  <span className="quantity-value">{item.quantity}</span>
                  <button
                    className="quantity-button"
                    onClick={() => handleIncrement(item)}
                  >
                    +
                  </button>
                </div>

                {/* II. Costo total de esa planta en el carrito */}
                <p className="cart-item-subtotal">
                  Subtotal: ${calculateTotalCost(item)}
                </p>

                {/* V. Botón eliminar */}
                <button className="remove-button" onClick={() => handleRemove(item)}>
                  Eliminar
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      <div className="cart-actions">
        {/* VII. Botón continuar comprando */}
        <button className="continue-shopping-button" onClick={handleContinueShopping}>
          Continuar comprando
        </button>
        {/* VI. Botón de pago -> "Próximamente" */}
        <button className="checkout-button" onClick={handleCheckoutShopping}>
          Pagar
        </button>
      </div>
    </div>
  );
}

export default CartItem;
