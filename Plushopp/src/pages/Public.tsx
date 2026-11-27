import Kartyak from "../components/Kartyak";
import { getCardImage } from "../utils/getCardImage";

function Public(){
    return (
        <section>
            <h2>Publikus felület</h2>
                <Kartyak />
                <article>
                                <div className="kep">
                                <img
                                    src="public/1.png"
                                />
                                </div>
                                <div>
                                    <h2 className="nev">
                                        {"Moyo"}
                                    </h2>
                                    <p>
                                        {"2026"}
                                    </p>
                                    <p className="ar">
                                        {5999} Ft
                                    </p>
                                </div>
                                <div className="g">
                                    <button className="gomb"> + </button>
                                </div>
                            </article>
        </section>
    )
}

export default Public;