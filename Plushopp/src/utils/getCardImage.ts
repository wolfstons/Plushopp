import { type plussType } from "../types/plussType";

export const FALLBACK_IMAGE = `${import.meta.env.BASE_URL}1.png`;

export function getCardImage(adat: plussType): string {
  const imageIndex = ((adat.id - 1) % 12) + 1;
  return `${import.meta.env.BASE_URL}${imageIndex}.png`;
}
