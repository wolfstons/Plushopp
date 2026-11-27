import { useState } from "react";
import { usePlussContext } from "../contexts/PlussContext";
import type { plussType } from "../types/plussType";
import { getCardImage, FALLBACK_IMAGE } from "../utils/getCardImage";

const SZINEK = ["kep-pink", "kep-kek", "kep-barna"];

interface KartyaProps {
  adat: plussType;
}

export default function Kartya({ adat }: KartyaProps) {
  const { kosarba } = usePlussContext();
  const [szin] = useState(
    () => SZINEK[Math.floor(Math.random() * SZINEK.length)],
  );

  return (
    <article>
      <div className="nev">
        <img
          className={szin}
          src={getCardImage(adat)}
          alt={adat.nev}
          onError={(e) => {
            const img = e.currentTarget;
            if (!img.src.endsWith(FALLBACK_IMAGE)) img.src = FALLBACK_IMAGE;
          }}
        />
      </div>
      <div>
        <h2 className="nev">{adat.nev}</h2>
        <p>{new Date(adat.szuletesidatum).toLocaleDateString("hu-HU")}</p>
        {adat.ar !== undefined && <p className="ar">{adat.ar} Ft</p>}
      </div>
      <div className="g">
        <button className="gomb" onClick={() => kosarba(adat.id)}>
          {" "}
          +{" "}
        </button>
      </div>
    </article>
  );
}
