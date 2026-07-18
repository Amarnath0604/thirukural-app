export interface Kural {
  Number: number;
  Line1: string;
  Line2: string;
  Translation: string;
  mv: string;
  sp: string;
  mk: string;
  explanation: string;
  couplet: string;
  transliteration1: string;
  transliteration2: string;
}

export interface KuralData {
  kural: Kural[];
}

export interface Adhigaram {
  name: string;
  translation: string;
  transliteration: string;
  number: number;
  start: number;
  end: number;
}

export interface ChapterGroup {
  name: string;
  transliteration: string;
  translation: string;
  number: number;
  chapters: { tamil: string; detail: Adhigaram[] };
}

export interface Section {
  name: string;
  transliteration: string;
  translation: string;
  number: number;
  chapterGroup: { tamil: string; detail: ChapterGroup[] };
}

export interface DetailRoot {
  tamil: string;
  section: { tamil: string; detail: Section[] };
}