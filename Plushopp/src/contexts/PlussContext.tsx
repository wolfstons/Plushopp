import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import type { plussType } from "../types/plussType";
import { getPluss } from "../services/PlussService";

interface PlussContextType {
  plussList: plussType[];
  load: boolean;
  error: string | null;
  kosar: KosarElem[];
  kosarba: (id: number) => void;
  kosarbolTorol: (id: number) => void;
}

export interface KosarElem {
  pluss: plussType;
  db: number;
}

const PlussContext = createContext<PlussContextType | undefined>(undefined);

export function PlussProvider({ children }: { children: ReactNode }) {
  const [plussList, setPlussList] = useState<plussType[]>([]);
  const [load, setLoad] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [kosar, setKosar] = useState<KosarElem[]>([]);

   useEffect(() => {
    getPluss()
      .then((data) => {
        setPlussList(data);
        setError(null);
      })
      .catch(() => {
        setError("Nem sikerült betölteni az adatokat");
      })
      .finally(() => {
        setLoad(false);
      });
  }, []); /* mellékhatásokat kezeli */ 

  function kosarba(id: number) {
    setKosar((elozo) => {
      const letezik = elozo.find((e) => e.pluss.id === id);
      if (letezik) {
        return elozo.map((e) =>
          e.pluss.id === id ? { ...e, db: e.db + 1 } : e,
        );
      }
      const pluss = plussList.find((e) => e.id === id);

      if (!pluss) return elozo;

      return [...elozo, { pluss: pluss, db: 1 }];
    });
  }

  function kosarbolTorol(id: number) {
    setKosar((elozo) => elozo.filter((e) => e.pluss.id !== id));
  }

  return (
    <PlussContext.Provider
      value={{ plussList, load, error, kosar, kosarba, kosarbolTorol }}
    >
      {children}
    </PlussContext.Provider>
  );
}

export function usePlussContext() {
  const context = useContext(PlussContext);
  if (context === undefined) {
    throw new Error("Csak a plussprovideren belül használható");
  }
  return context;
}
