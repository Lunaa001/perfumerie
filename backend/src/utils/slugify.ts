const COMBINING_DIACRITICS = new RegExp("[̀-ͯ]", "g");

export function slugify(text: string): string {
  return text
    .toString()
    .normalize("NFD")
    .replace(COMBINING_DIACRITICS, "")
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}
