import { useContext } from "react";
import { CartContext } from "../context/CartContext";

function CartWidget() {
  const { totalItems } = useContext(CartContext);

  return (
    <div style={{ marginLeft: "20px" }}>
      🛒 {totalItems}
    </div>
  );
}

export default CartWidget;