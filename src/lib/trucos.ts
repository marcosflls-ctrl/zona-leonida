import fs from 'node:fs';

// Códigos de trucos ya conocidos, leídos de la guía principal de trucos para que la portada de /trucos/
// muestre siempre los mismos que la guía (se actualizan en un solo sitio: el archivo .md de la guía).
export const GUIA_TRUCOS = 'gta-6-trucos-claves-ps5-xbox';

export type Truco = { nombre: string; efecto: string; reto: string; codigo: string };

export function codigosConocidos(): Truco[] {
  const texto = fs.readFileSync(`src/content/posts/${GUIA_TRUCOS}.md`, 'utf8');
  const limpio = (s: string) => s.replace(/\*\*/g, '').trim();
  const trucos: Truco[] = [];
  for (const linea of texto.split(/\r?\n/)) {
    if (!linea.startsWith('|') || linea.startsWith('|---')) continue;
    const celdas = linea.split('|').slice(1, -1).map(limpio);
    if (celdas[0] === 'Truco' || celdas[0] === 'Vehículo' || celdas[0] === 'Filtro') continue; // cabeceras
    // Tablas de 4 columnas (truco, efecto, reto, código) y la de vehículos (vehículo, reto, código)
    const [nombre, efecto, reto, codigo] = celdas.length === 3 ? [celdas[0], 'Hace aparecer este vehículo', celdas[1], celdas[2]] : celdas;
    if (!codigo || !/[↑↓←→]/.test(codigo)) continue; // solo los que ya tienen código
    trucos.push({ nombre, efecto, reto, codigo });
  }
  // Los del entorno van en una lista: «- **Cycle Weather:** cambia el clima. ... Código: ↓ → ↑ ...»
  for (const m of texto.matchAll(/^- \*\*([^*]+):\*\* ([^.]+)\. ([^\n]*?)Código: ([↑↓←→ ]+)/gm)) {
    trucos.push({ nombre: m[1].trim(), efecto: m[2].trim(), reto: m[3].replace(/^Se desbloquea /, '').replace(/\.\s*$/, '').trim(), codigo: m[4].trim() });
  }
  return trucos;
}
