const stripAccents = (s: string) => s.normalize("NFD").replace(/\p{Diacritic}/gu, "");

// URL-safe key shared by city links and the store list anchors ("Bogotá" -> "bogota")
export const cityKey = (city: string) =>
  stripAccents(city.trim()).toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

export type CityGroup<T> = { key: string; name: string; items: T[] };

// Sanity has the same city spelled with and without accents ("Bogota" / "Bogotá")
export function groupByCity<T extends { city: string | null }>(items: T[]): CityGroup<T>[] {
  const groups = new Map<string, { spellings: Set<string>; items: T[] }>();
  for (const item of items) {
    const name = (item.city ?? "").trim();
    if (!name) continue;
    const key = cityKey(name);
    const group = groups.get(key) ?? { spellings: new Set<string>(), items: [] };
    group.spellings.add(name);
    group.items.push(item);
    groups.set(key, group);
  }
  return [...groups.entries()].map(([key, { spellings, items }]) => {
    const all = [...spellings];
    return { key, name: all.find((s) => s !== stripAccents(s)) ?? all[0], items };
  });
}
