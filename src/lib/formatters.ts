const UNIDADES = [
  'cero',
  'uno',
  'dos',
  'tres',
  'cuatro',
  'cinco',
  'seis',
  'siete',
  'ocho',
  'nueve',
];

const ESPECIALES: Record<number, string> = {
  10: 'diez',
  11: 'once',
  12: 'doce',
  13: 'trece',
  14: 'catorce',
  15: 'quince',
  16: 'dieciséis',
  17: 'diecisiete',
  18: 'dieciocho',
  19: 'diecinueve',
  20: 'veinte',
  21: 'veintiuno',
  22: 'veintidós',
  23: 'veintitrés',
  24: 'veinticuatro',
  25: 'veinticinco',
  26: 'veintiséis',
  27: 'veintisiete',
  28: 'veintiocho',
  29: 'veintinueve',
};

const DECENAS: Record<number, string> = {
  3: 'treinta',
  4: 'cuarenta',
  5: 'cincuenta',
  6: 'sesenta',
  7: 'setenta',
  8: 'ochenta',
  9: 'noventa',
};

const CENTENAS: Record<number, string> = {
  1: 'ciento',
  2: 'doscientos',
  3: 'trescientos',
  4: 'cuatrocientos',
  5: 'quinientos',
  6: 'seiscientos',
  7: 'setecientos',
  8: 'ochocientos',
  9: 'novecientos',
};

const MESES = [
  'enero',
  'febrero',
  'marzo',
  'abril',
  'mayo',
  'junio',
  'julio',
  'agosto',
  'septiembre',
  'octubre',
  'noviembre',
  'diciembre',
];

export function numeroALetras(input: number | string): string {
  const n = Math.floor(Math.abs(Number(input) || 0));

  function m100(x: number): string {
    if (x < 10) return UNIDADES[x];
    if (x < 30) return ESPECIALES[x];
    const d = Math.floor(x / 10);
    const u = x % 10;
    return DECENAS[d] + (u ? ` y ${UNIDADES[u]}` : '');
  }

  function m1000(x: number): string {
    if (x === 100) return 'cien';
    if (x < 100) return m100(x);
    const c = Math.floor(x / 100);
    const r = x % 100;
    return CENTENAS[c] + (r ? ` ${m100(r)}` : '');
  }

  if (n < 1000) return m1000(n);
  const miles = Math.floor(n / 1000);
  const resto = n % 1000;
  const mt = miles === 1 ? 'mil' : `${m1000(miles)} mil`;
  return mt + (resto ? ` ${m1000(resto)}` : '');
}

export function cantidadTexto(qty: string | number): string {
  const n = parseInt(String(qty), 10);
  if (Number.isNaN(n)) return '';
  const letras = numeroALetras(n);
  return `${n} (${letras.charAt(0).toUpperCase()}${letras.slice(1)})`;
}

export function fechaLarga(iso: string): string {
  if (!iso) return '';
  const parts = iso.split('-');
  if (parts.length !== 3) return iso;
  const d = parseInt(parts[2], 10);
  const m = parseInt(parts[1], 10);
  const a = parts[0];
  if (!MESES[m - 1]) return iso;
  return `${d} de ${MESES[m - 1]} de ${a}`;
}

export function escHtml(s: unknown): string {
  return String(s == null ? '' : s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

let uidCounter = 0;
export function createUid(prefix = 'id'): string {
  uidCounter += 1;
  return `${prefix}_${Date.now().toString(36)}_${uidCounter.toString(36)}`;
}
