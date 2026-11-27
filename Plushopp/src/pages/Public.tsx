import { Link } from "react-router";
import Kartyak from "../components/Kartyak";
import { getCardImage } from "../utils/getCardImage";

function Public() {
  return (
    <section>
      <h2>Publikus felület</h2>
      <Kartyak />
    </section>
  );
}

export default Public;
