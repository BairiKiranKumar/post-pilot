const offset = (ch: string, lowerBase: number, upperBase: number): string => {
  const c = ch.codePointAt(0)!;
  if (c >= 0x61 && c <= 0x7a) return String.fromCodePoint(lowerBase + (c - 0x61));
  if (c >= 0x41 && c <= 0x5a) return String.fromCodePoint(upperBase + (c - 0x41));
  return ch;
};

const toBold = (s: string) => [...s].map(c => offset(c, 0x1D5EE, 0x1D5D4)).join("");
const toItalic = (s: string) => [...s].map(c => offset(c, 0x1D622, 0x1D608)).join("");
const toMono = (s: string) => [...s].map(c => offset(c, 0x1D68A, 0x1D670)).join("");

export function formatForLinkedIn(md: string): string {
  if (!md) return '';
  return md
    .replace(/\*\*\*(.+?)\*\*\*/g, (_, t) => toBold(toItalic(t))) // bold-italic
    .replace(/\*\*(.+?)\*\*/g, (_, t) => toBold(t))               // bold
    .replace(/\*(.+?)\*/g, (_, t) => toItalic(t))                 // italic
    .replace(/`(.+?)`/g, (_, t) => toMono(t));                    // mono
}
