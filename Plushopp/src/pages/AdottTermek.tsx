import { Link, useParams } from "react-router";
import { usePlussContext } from "../contexts/PlussContext";

function AdottTermek(){
  const { id } = useParams();
  const {kosarba} = usePlussContext()
  
  return (
    <section>
      <h2>Termék részletei</h2>
      <p>A termék azonosítója: {id}</p>
      <Link to="/">Vissza a termékekhez</Link>
      <button onClick={()=> { if (id) {
                    kosarba(Number(id));
                }}}> + </button>
    </section>

  );
}

export default AdottTermek;