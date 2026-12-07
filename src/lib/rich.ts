/**
 * Minimale opmaak voor teksten in de config-bestanden (geen Markdown-bibliotheek nodig):
 *   [linktekst](/pad)  → interne link
 *   **vet**            → <strong>
 * Alle overige tekens worden ge-escaped, dus content kan nooit HTML injecteren.
 */
const esc = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!);

export function rich(text: string): string {
  return esc(text)
    .replace(/\[([^\]]+)\]\((\/[^)\s]*|#[\w-]+)\)/g, '<a class="link" href="$2">$1</a>')
    .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
}

/** Zelfde tekst zonder opmaak (voor meta-omschrijvingen en JSON-LD). */
export function plain(text: string): string {
  return text.replace(/\[([^\]]+)\]\([^)]*\)/g, '$1').replace(/\*\*([^*]+)\*\*/g, '$1');
}
