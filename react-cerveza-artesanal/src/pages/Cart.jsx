import { useContext } from "react";
import { CartContext } from "../context/CartContext";

function Cart() {
  const {
    cart,
    clearCart,
    totalItems,
    totalPrice,
    addToCart,
    removeOneFromCart,
  } = useContext(CartContext);

  return (
    <div className="cart-container">
      <h2>Carrito</h2>

      <p className="cart-summary-text">Total de productos: {totalItems}</p>

      {cart.length === 0 ? (
        <p className="cart-empty">El carrito está vacío</p>
      ) : (
        <>
          {cart.map((item) => (
            <div key={item.id} className="cart-item">
              <div className="cart-item-image">
                <img src={item.image} alt={item.name} />
              </div>

              <div className="cart-item-info">
                <h3>{item.name}</h3>
                <p>Precio unitario: ${item.price}</p>
                <p>Cantidad: {item.quantity}</p>
                <p>Subtotal: ${item.price * item.quantity}</p>
              </div>

              <div className="cart-item-controls">
                <button
                  className="btn-primary qty-btn"
                  onClick={() => removeOneFromCart(item.id)}
                >
                  -
                </button>

                <span className="cart-qty">{item.quantity}</span>

                <button
                  className="btn-primary qty-btn"
                  onClick={() => addToCart(item)}
                >
                  +
                </button>
              </div>
            </div>
          ))}

          <div className="cart-total-box">
            <h3>Total: ${totalPrice}</h3>

            <div className="cart-actions">
              <button className="btn-secondary" onClick={clearCart}>
                Vaciar carrito
              </button>

              <button className="btn-primary">Finalizar compra</button>
            </div>
          </div>
        </>
      )}
    </div>
  );
}

export default Cart;