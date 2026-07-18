import raw from "./detail.json";
import { DetailRoot, Section } from "../types";

const root = raw as unknown as DetailRoot[];

export function getSections(): Section[] {
  return root[0].section.detail;
}