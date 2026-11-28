const WORDS = ["No", "One", "Two", "Three", "Four", "Five", "Six", "Seven", "Eight", "Nine", "Ten"];

/** Capitalised English word for small counts ("Five"), digits beyond ten. */
export function countWord(n: number): string {
  return WORDS[n] ?? String(n);
}

/** Splits prose into sentences (keeps the terminal punctuation). */
export function sentences(text: string): string[] {
  return text.match(/[^.!?]+[.!?]+(?=\s|$)|[^.!?]+$/g)?.map((s) => s.trim()).filter(Boolean) ?? [];
}

/** The first `count` sentences of a text. */
export function excerpt(text: string, count = 2): string {
  return sentences(text).slice(0, count).join(" ");
}
