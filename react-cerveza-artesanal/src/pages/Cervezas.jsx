import ipa from "../assets/IPA-Andina.png";
import golden from "../assets/Golden-Sur.png";
import stout from "../assets/Stout-Negra.png";
import honey from "../assets/Honey-beer.png";
import amber from "../assets/Amber-lager.png";
import session from "../assets/session-ipa.png";

const beers = [
  {
    id: 1,
    name: "IPA Andina",
    image: ipa,
    description:
      "Cerveza de sabor intenso, con amargor marcado y aroma lupulado. Ideal para quienes buscan una birra con personalidad.",
  },
  {
    id: 2,
    name: "Golden Sur",
    image: golden,
    description:
      "Suave, refrescante y equilibrada. Tiene un perfil más liviano y fácil de tomar, perfecta para cualquier ocasión.",
  },
  {
    id: 3,
    name: "Stout Negra",
    image: stout,
    description:
      "Cerveza oscura con notas tostadas, cuerpo medio y espuma cremosa. Ideal para quienes prefieren sabores más profundos.",
  },
  {
    id: 4,
    name: "Honey Beer",
    image: honey,
    description:
      "Cerveza suave con un toque dulce gracias a la miel. Muy fácil de tomar y perfecta para quienes recién arrancan.",
  },
  {
    id: 5,
    name: "Amber Lager",
    image: amber,
    description:
      "De color ámbar, con equilibrio entre maltas tostadas y lúpulo. Sabor suave con un final limpio.",
  },
  {
    id: 6,
    name: "Session IPA",
    image: session,
    description:
      "IPA más liviana, con mucho aroma a lúpulo pero menor graduación. Refrescante y fácil de tomar.",
  },
];

function Cervezas() {
  return (
    <div className="info-page">
      <h2>Nuestras Cervezas</h2>

      <div className="beer-info-grid">
        {beers.map((beer) => (
          <div key={beer.id} className="info-card">
            <img src={beer.image} alt={beer.name} className="info-card-img" />
            <h3>{beer.name}</h3>
            <p>{beer.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Cervezas;