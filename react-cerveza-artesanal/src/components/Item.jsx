import { useContext, useState } from "react";
import { useNavigate } from "react-router-dom";
import { CartContext } from "../context/CartContext";

function Item({ product }) {
  const { addToCart } = useContext(CartContext);
  const navigate = useNavigate();
  const [flipped, setFlipped] = useState(false);

  const handleFlip = () => {
    setFlipped(!flipped);
  };

  const handleAddToCart = (e) => {
    e.stopPropagation();
    addToCart(product);
    navigate("/cart");
  };

  return (
    <div className="product-card-flip" onClick={handleFlip}>
      <div className={`product-card-inner ${flipped ? "flipped" : ""}`}>
        <div className="product-card-face product-card-front">
          <img
            src={product.image}
            alt={product.name}
            className="product-img"
          />

          <p className="product-price">Precio: ${product.price}</p>

          <div className="product-card-actions">
            <button className="btn-primary" onClick={handleAddToCart}>
              Agregar al carrito
            </button>
          </div>
        </div>

        <div className="product-card-face product-card-back">
          <h3>{product.name}</h3>

          <p className="product-description">{product.description}</p>

          <div className="product-card-actions">
            <button className="btn-primary" onClick={handleAddToCart}>
              Agregar al carrito
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Item;