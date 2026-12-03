import { readFile, writeFile } from "node:fs/promises";

const queries = [
  { section: "republica", q: '"anticorruption" OR "anti-corruption" "public procurement" AI transparency policy' },
  { section: "republica", q: '"beneficial ownership" OR "asset recovery" anti-corruption reform' },
  { section: "sin-republica", q: 'Argentina (Kirchner OR kirchnerismo) (corrupción OR lavado OR investigación judicial)' },
  { section: "sin-republica", q: 'Argentina ("La Libertad Avanza" OR Milei) (corrupción OR sobornos OR investigación judicial)' }
];

const decode = s => (s || "").replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, "$1").replace(/<[^>]+>/g, " ").replace(/&amp;/g, "&").replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/\s+/g, " ").trim();
const tag = (xml, name) => decode(xml.match(new RegExp("<" + name + "[^>]*>([\\s\\S]*?)</" + name + ">","i"))?.[1] || "");
const cutoff = Date.now() - 14 * 86400000;
const results = [];
for (const item of queries) {
  const url = "https://news.google.com/rss/search?q=" + encodeURIComponent(item.q) + "&hl=es-419&gl=AR&ceid=AR:es-419";
  try {
    const response = await fetch(url, { headers: { "User-Agent": "POTENCIA-Radar/1.0" } });
    if (!response.ok) continue;
    const xml = await response.text();
    for (const match of xml.matchAll(/<item>([\s\S]*?)<\/item>/gi)) {
      const body = match[1];
      const title = tag(body, "title");
      const link = tag(body, "link");
      const dateText = tag(body, "pubDate");
      const timestamp = Date.parse(dateText);
      const source = tag(body, "source") || "Google News";
      if (!title || !link || !Number.isFinite(timestamp) || timestamp < cutoff) continue;
      if (results.some(x => x.url === link)) continue;
      results.push({
        section: item.section,
        title,
        source,
        url: link,
        publishedAt: new Date(timestamp).toISOString(),
        status: "Seguimiento pendiente de verificación",
        summary: "Novedad detectada automáticamente en fuentes periodísticas. Requiere lectura y validación editorial antes de considerarse un hecho acreditado."
      });
    }
  } catch (error) {
    console.error("Feed unavailable:", item.section, String(error));
  }
}
results.sort((a,b) => Date.parse(b.publishedAt) - Date.parse(a.publishedAt));
const file = "observatorio/radar-feed.json";
let previous = [];
try { previous = JSON.parse(await readFile(file, "utf8")); } catch {}
const merged = [...results, ...previous].filter((x, i, arr) => arr.findIndex(y => y.url === x.url) === i).slice(0, 80);
await writeFile(file, JSON.stringify({ updatedAt: new Date().toISOString(), items: merged }, null, 2) + "\n");
console.log("Radar feed refreshed:", results.length, "new items;", merged.length, "retained.");
