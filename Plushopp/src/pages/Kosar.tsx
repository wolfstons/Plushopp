import { usePlussContext } from "../contexts/PlussContext";
import Kartya from "../components/Kartya";

function Kosar() {
  const { kosar, kosarbolTorol } = usePlussContext();

  if (kosar.length === 0) {
    return (
      <section>
        <h2>Kosár</h2>
        <p>A kosár jelenleg üres.</p>
      </section>
    );
  }

  return (
    <section className="kosar">
      <h2>Kosár</h2>
      {kosar.map((elem) => (
        <div key={elem.pluss.id}>
          <Kartya adat={elem.pluss} />
          <p>Mennyiség: {elem.db} db</p>
          <button onClick={() => kosarbolTorol(elem.pluss.id)}>Törlés</button>
        </div>
      ))}
    </section>
  );
}

export default Kosar;
