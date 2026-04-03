import ItemList from "./ItemList";
import ipa from "../assets/IPA-Andina.png";
import golden from "../assets/Golden-Sur.png";
import stout from "../assets/Stout-Negra.png";
import honey from "../assets/Honey-beer.png";
import amber from "../assets/Amber-lager.png";
import session from "../assets/session-ipa.png";

const products = [
  {
    id: 1,
    name: "IPA Andina",
    price: 3500,
    image: ipa,
    description:
      "Cerveza intensa, amarga y muy aromática, ideal para quienes disfrutan sabores marcados.",
  },
  {
    id: 2,
    name: "Golden Sur",
    price: 3200,
    image: golden,
    description:
      "Refrescante, suave y equilibrada. Perfecta para tomar en cualquier momento.",
  },
  {
    id: 3,
    name: "Stout Negra",
    price: 3800,
    image: stout,
    description:
      "Oscura, cremosa y con notas tostadas. Una opción profunda y con carácter.",
  },
  {
    id: 4,
    name: "Honey Beer",
    price: 3300,
    image: honey,
    description:
      "Suave, levemente dulce y amigable al paladar gracias al toque de miel.",
  },
  {
    id: 5,
    name: "Amber Lager",
    price: 3400,
    image: amber,
    description:
      "Color ámbar y sabor balanceado entre maltas y lúpulo, con final limpio.",
  },
  {
    id: 6,
    name: "Session IPA",
    price: 3100,
    image: session,
    description:
      "Liviana, refrescante y lupulada. Una IPA fácil de tomar.",
  },
];

function ItemListContainer() {
  return (
    <section className="catalog-section">
      <h2 className="section-title">Catálogo de productos</h2>
      <ItemList products={products} />
    </section>
  );
}

export default ItemListContainer;