import data from "./kurals.json";
import { Kural, KuralData } from "../types";

const allKurals: Kural[] = (data as KuralData).kural;

export function getKuralOfDay(date: Date = new Date()): Kural {
  const start = new Date(date.getFullYear(), 0, 0);
  const diff = date.getTime() - start.getTime();
  const dayOfYear = Math.floor(diff / (1000 * 60 * 60 * 24));
  const index = (dayOfYear - 1 + allKurals.length) % allKurals.length;
  return allKurals[index];
}

export function getAllKurals(): Kural[] {
  return allKurals;
}