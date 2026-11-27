import { useState } from "react";
import type { plussType } from "../types/plussType";
import { getCardImage, FALLBACK_IMAGE } from "../utils/getCardImage";

const SZINEK = ["kep-pink", "kep-kek", "kep-barna"];

interface TablaSorProps {
  adat: plussType;
  onEdit?: (adat: plussType) => void;
  onDelete?: (id: number) => void;
}

export default function TablaSor({ adat, onEdit, onDelete }: TablaSorProps) {
  const [szin] = useState(
    () => SZINEK[Math.floor(Math.random() * SZINEK.length)],
  );
  return (
    <tr>
      <td>{adat.id}</td>
      <td>
        <img
          className={szin}
          src={getCardImage(adat)}
          alt={adat.nev}
          width={50}
          height={50}
          style={{ objectFit: "cover" }}
          onError={(e) => {
            const img = e.currentTarget;
            if (!img.src.endsWith(FALLBACK_IMAGE)) img.src = FALLBACK_IMAGE;
          }}
        />
      </td>
      <td>{adat.nev}</td>
      <td>{new Date(adat.szuletesidatum).toLocaleDateString("hu-HU")}</td>
      <td className="ar">{adat.ar !== undefined ? `${adat.ar} Ft` : "-"}</td>
      <td>
        {onEdit && (
          <button type="button" onClick={() => onEdit(adat)}>
            Szerkesztés
          </button>
        )}
        {onDelete && (
          <button type="button" onClick={() => onDelete(adat.id)}>
            Törlés
          </button>
        )}
      </td>
    </tr>
  );
}
