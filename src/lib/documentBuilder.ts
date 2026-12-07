import { GROUPS } from '@/data/catalog';
import { cantidadTexto, escHtml, fechaLarga } from '@/lib/formatters';
import type { DocumentState, MissingFieldItem } from '@/types/document';

function ph(text: string): string {
  return `<span class="ph">[${escHtml(text)}]</span>`;
}

function val(v: string | number | undefined, placeholder: string): string {
  const s = String(v ?? '').trim();
  return s ? escHtml(s) : ph(placeholder);
}

function valLines(v: string | undefined, placeholder: string): string {
  const s = String(v ?? '').trim();
  return s ? escHtml(s).replace(/\n/g, '<br>') : ph(placeholder);
}

export function buildAnexoHTML(state: DocumentState): string {
  const g = state.general;
  let html = '';
  html += `<h1 class="doc-title-left">${val(g.anexoTitulo, 'Anexo 1. Equipamiento')}</h1>`;
  html += '<p class="doc-section">Antecedentes</p>';
  html += `<p class="doc-p">${valLines(g.antecedentes, 'Antecedentes del proyecto')}</p>`;
  html += '<p class="doc-section">Descripción general</p>';
  html += `<p class="doc-p">${valLines(g.descripcion, 'Descripción general del proyecto')}</p>`;
  html += '<p class="doc-section">Requerimiento dispositivos y accesorios</p>';
  html +=
    '<p class="doc-p">A continuación, se describen las especificaciones técnicas de los equipos de cómputo solicitados, los equipos de almacenamiento y los accesorios que conforman este proyecto.</p>';

  if (!state.concepts.length) {
    html += '<p class="doc-empty">Agrega al menos un concepto para ver el requerimiento.</p>';
  } else {
    const groupOrder = GROUPS.slice();
    state.concepts.forEach((c) => {
      const gr = c.group || GROUPS[0];
      if (!groupOrder.includes(gr)) groupOrder.push(gr);
    });

    let partida = 0;
    groupOrder.forEach((gr) => {
      const inGroup = state.concepts.filter((c) => (c.group || GROUPS[0]) === gr);
      if (!inGroup.length) return;
      html += `<p class="doc-group">${escHtml(gr)}</p>`;
      html +=
        '<table class="doc-table"><thead><tr><th style="width:70px">Partida</th><th>Descripción</th><th style="width:130px;text-align:center">Cantidad</th></tr></thead><tbody>';
      inGroup.forEach((c) => {
        partida += 1;
        html +=
          `<tr><td style="text-align:center">${partida}</td><td>${val(c.name, 'Nombre del concepto')}` +
          ((c.referencia || '').trim() ? `<br>${escHtml(c.referencia)}` : '') +
          `</td><td class="qty">${cantidadTexto(c.qty) ? escHtml(cantidadTexto(c.qty)) : ph('Cantidad')}</td></tr>`;
      });
      html += '</tbody></table>';
    });

    html += '<p class="doc-section">Especificaciones técnicas:</p>';
    state.concepts.forEach((c) => {
      html += `<p class="doc-group">${escHtml((c.subtitle || '').trim() || c.name || 'Concepto')}</p>`;
      const rows = c.rows.filter((r) => (r.c || '').trim() || (r.d || '').trim());
      if (rows.length) {
        html +=
          '<table class="doc-table"><thead><tr><th style="width:30%">Característica</th><th>Descripción</th></tr></thead><tbody>';
        rows.forEach((r) => {
          html += `<tr><td class="cname">${val(r.c, 'Característica')}</td><td>${val(r.d, 'Descripción')}</td></tr>`;
        });
        html += '</tbody></table>';
      } else {
        html +=
          '<p class="doc-empty">Sin especificaciones todavía: agrega características en el formulario.</p>';
      }
    });
  }

  html += '<p class="doc-section">Estimación presupuestal:</p>';
  if ((g.estimacion || '').trim()) {
    html += `<p class="doc-p">${valLines(g.estimacion, '')}</p>`;
  }
  if ((g.apendiceA || '').trim()) {
    html += '<p class="doc-section">Apéndice A. Opcionales</p>';
    html += `<p class="doc-p">${valLines(g.apendiceA, '')}</p>`;
  }
  if ((g.apendiceB || '').trim()) {
    html += '<p class="doc-section">Apéndice B. Propuesta económica</p>';
    html += `<p class="doc-p">${valLines(g.apendiceB, '')}</p>`;
  }

  return html;
}

export function buildInstructivoHTML(state: DocumentState): string {
  const g = state.general;
  const prepDe = g.articulo === 'el' ? 'del' : 'de la';
  const dirigida = g.genero === 'f' ? 'a la' : 'al';
  const destinatario = `${(g.tratamiento || '').trim()} ${(g.nombre || '').trim()}`.trim();
  const plazo = String(g.plazo ?? '').trim();
  const vigencia = String(g.vigencia ?? '').trim();
  const correos = (g.correos || '')
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean);
  const fecha = fechaLarga(g.fecha);

  const bullets = [
    `Deberán ser dirigidas ${dirigida} <strong>${destinatario ? escHtml(destinatario) : ph('Nombre de quien recibe')}</strong>, ${val(g.cargo, 'Cargo')} ${prepDe} ${val(g.entidad, 'Dependencia')}.`,
    'Indicar el origen de los bienes (nacional o importado).',
    `El plazo de entrega de los bienes deberá ser a más tardar en <strong>${plazo ? escHtml(plazo) : ph('N')} semanas</strong> en el almacén ${prepDe} ${val(g.entidad, 'Dependencia')}, ubicado en ${val(g.direccion, 'Dirección del almacén')}.`,
    `La vigencia de la propuesta deberá ser al menos de <strong>${vigencia ? escHtml(vigencia) : ph('N')} días</strong>.`,
    'Lugar y fecha en que se realizó la cotización.',
    'La persona autorizada deberá firmar la cotización (obligatorio).',
    'La cotización debe ser expresada en pesos mexicanos especificando el cambio de dólar que utilizó para esta, además se deben señalar precios unitarios y precios totales con IVA de acuerdo con el requerimiento. <strong>Importante: No agregar conceptos adicionales.</strong>',
    'Se deberán incluir los datos fiscales del canal (razón social, RFC, dirección fiscal y datos de contacto).',
  ];

  let html = '';
  html += '<h1 class="doc-title">Solicitud para cotización de estudio de mercado</h1>';
  html +=
    `<p class="doc-p">Por medio del presente, la Universidad Nacional Autónoma de México, a través ${prepDe} <strong>${val(g.entidad, 'Dependencia')}</strong>, solicita atentamente la cotización ` +
    `correspondiente al estudio de mercado referente a la adquisición de equipo derivado del proyecto: <strong>\u201C${val(g.proyecto, 'Nombre del proyecto')}\u201D</strong>, con base en el requerimiento técnico adjunto.</p>`;
  html +=
    '<p class="doc-p">Las cotizaciones presentadas deberán considerar todas y cada una de las siguientes especificaciones:</p>';
  html += `<ul class="doc-list">${bullets.map((b) => `<li>${b}</li>`).join('')}</ul>`;
  html +=
    `<p class="doc-p">Las cotizaciones deberán hacerse llegar en formato PDF a los correos electrónicos: <strong>${correos.length ? escHtml(correos.join(', ')) : ph('correos')}</strong>, antes del <strong>${fecha ? escHtml(fecha) : ph('fecha límite')}</strong>, para su consideración.</p>`;

  html += `<h2 class="doc-h2">${val(g.titulo, 'Encabezado del requerimiento')}</h2>`;
  html += '<h3 class="doc-h3">1.- Resumen de Equipamiento</h3>';

  if (!state.concepts.length) {
    html += '<p class="doc-empty">Agrega al menos un concepto para ver el requerimiento.</p>';
  } else {
    html +=
      '<table class="doc-table"><thead><tr><th>Concepto (bien / servicio)</th><th style="width:130px;text-align:center">Cantidad</th></tr></thead><tbody>';
    state.concepts.forEach((c) => {
      html += `<tr><td>${val(c.name, 'Nombre del concepto')}</td><td class="qty">${cantidadTexto(c.qty) ? escHtml(cantidadTexto(c.qty)) : ph('Cantidad')}</td></tr>`;
    });
    html += '</tbody></table>';
    html += '<h3 class="doc-h3">2.- Especificaciones Técnicas por Concepto (Anexo Técnico Detallado)</h3>';
    state.concepts.forEach((c, i) => {
      html += `<p class="doc-concept"><strong>Concepto ${i + 1}.</strong> ${val(c.name, 'Nombre del concepto')}</p>`;
      if ((c.subtitle || '').trim()) {
        html += `<p class="doc-subtitle">${escHtml(c.subtitle)}</p>`;
      }
      const rows = c.rows.filter((r) => (r.c || '').trim() || (r.d || '').trim());
      if (rows.length) {
        html +=
          '<table class="doc-table"><thead><tr><th style="width:30%">Característica</th><th>Descripción</th></tr></thead><tbody>';
        rows.forEach((r) => {
          html += `<tr><td class="cname">${val(r.c, 'Característica')}</td><td>${val(r.d, 'Descripción')}</td></tr>`;
        });
        html += '</tbody></table>';
      } else {
        html +=
          '<p class="doc-empty">Sin especificaciones todavía: agrega características en el formulario.</p>';
      }
    });
  }

  return html;
}

export function buildDocHTML(state: DocumentState): string {
  return state.docType === 'anexo' ? buildAnexoHTML(state) : buildInstructivoHTML(state);
}

export function buildPlainText(state: DocumentState): string {
  return state.docType === 'anexo' ? buildAnexoText(state) : buildInstructivoText(state);
}

function buildAnexoText(state: DocumentState): string {
  const g = state.general;
  const lines: string[] = [];
  lines.push((g.anexoTitulo || 'Anexo 1. Equipamiento').toUpperCase());
  lines.push('');
  lines.push('Antecedentes');
  lines.push(g.antecedentes || '');
  lines.push('');
  lines.push('Descripción general');
  lines.push(g.descripcion || '');
  lines.push('');
  lines.push('Requerimiento dispositivos y accesorios');
  lines.push(
    'A continuación, se describen las especificaciones técnicas de los equipos de cómputo solicitados, los equipos de almacenamiento y los accesorios que conforman este proyecto.'
  );

  const groupOrder = GROUPS.slice();
  state.concepts.forEach((c) => {
    const gr = c.group || GROUPS[0];
    if (!groupOrder.includes(gr)) groupOrder.push(gr);
  });

  let partida = 0;
  groupOrder.forEach((gr) => {
    const inGroup = state.concepts.filter((c) => (c.group || GROUPS[0]) === gr);
    if (!inGroup.length) return;
    lines.push('');
    lines.push(gr);
    inGroup.forEach((c) => {
      partida += 1;
      lines.push(
        `  Partida ${partida}. ${c.name || ''}${(c.referencia || '').trim() ? ` — ${c.referencia}` : ''} — Cantidad: ${cantidadTexto(c.qty)}`
      );
    });
  });

  lines.push('');
  lines.push('Especificaciones técnicas:');
  state.concepts.forEach((c) => {
    lines.push('');
    lines.push((c.subtitle || '').trim() || c.name || 'Concepto');
    c.rows.forEach((r) => {
      if ((r.c || '').trim() || (r.d || '').trim()) {
        lines.push(`  ${r.c || ''}: ${r.d || ''}`);
      }
    });
  });

  lines.push('');
  lines.push('Estimación presupuestal:');
  if ((g.estimacion || '').trim()) lines.push(g.estimacion);
  if ((g.apendiceA || '').trim()) {
    lines.push('');
    lines.push('Apéndice A. Opcionales');
    lines.push(g.apendiceA);
  }
  if ((g.apendiceB || '').trim()) {
    lines.push('');
    lines.push('Apéndice B. Propuesta económica');
    lines.push(g.apendiceB);
  }

  return lines.join('\n');
}

function buildInstructivoText(state: DocumentState): string {
  const g = state.general;
  const prepDe = g.articulo === 'el' ? 'del' : 'de la';
  const dirigida = g.genero === 'f' ? 'a la' : 'al';
  const destinatario = `${(g.tratamiento || '').trim()} ${(g.nombre || '').trim()}`.trim();
  const correos = (g.correos || '')
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean)
    .join(', ');

  const lines: string[] = [];
  lines.push('SOLICITUD PARA COTIZACIÓN DE ESTUDIO DE MERCADO');
  lines.push('');
  lines.push(
    `Por medio del presente, la Universidad Nacional Autónoma de México, a través ${prepDe} ${g.entidad || ''}, solicita atentamente la cotización correspondiente al estudio de mercado referente a la adquisición de equipo derivado del proyecto: \u201C${g.proyecto || ''}\u201D, con base en el requerimiento técnico adjunto.`
  );
  lines.push('');
  lines.push(
    'Las cotizaciones presentadas deberán considerar todas y cada una de las siguientes especificaciones:'
  );
  lines.push('');

  const bullets = [
    `Deberán ser dirigidas ${dirigida} ${destinatario}, ${g.cargo || ''} ${prepDe} ${g.entidad || ''}.`,
    'Indicar el origen de los bienes (nacional o importado).',
    `El plazo de entrega de los bienes deberá ser a más tardar en ${g.plazo || ''} semanas en el almacén ${prepDe} ${g.entidad || ''}, ubicado en ${g.direccion || ''}.`,
    `La vigencia de la propuesta deberá ser al menos de ${g.vigencia || ''} días.`,
    'Lugar y fecha en que se realizó la cotización.',
    'La persona autorizada deberá firmar la cotización (obligatorio).',
    'La cotización debe ser expresada en pesos mexicanos especificando el cambio de dólar que utilizó para esta, además se deben señalar precios unitarios y precios totales con IVA de acuerdo con el requerimiento. Importante: No agregar conceptos adicionales.',
    'Se deberán incluir los datos fiscales del canal (razón social, RFC, dirección fiscal y datos de contacto).',
  ];
  bullets.forEach((b) => lines.push(`  • ${b}`));
  lines.push('');
  lines.push(
    `Las cotizaciones deberán hacerse llegar en formato PDF a los correos electrónicos: ${correos}, antes del ${fechaLarga(g.fecha)}, para su consideración.`
  );
  lines.push('');
  lines.push((g.titulo || '').toUpperCase());
  lines.push('');
  lines.push('1.- Resumen de Equipamiento');
  state.concepts.forEach((c) => {
    lines.push(`  ${c.name || ''} — Cantidad: ${cantidadTexto(c.qty)}`);
  });
  lines.push('');
  lines.push('2.- Especificaciones Técnicas por Concepto (Anexo Técnico Detallado)');
  state.concepts.forEach((c, i) => {
    lines.push('');
    lines.push(`Concepto ${i + 1}. ${c.name || ''}`);
    if ((c.subtitle || '').trim()) lines.push(c.subtitle);
    c.rows.forEach((r) => {
      if ((r.c || '').trim() || (r.d || '').trim()) {
        lines.push(`  ${r.c || ''}: ${r.d || ''}`);
      }
    });
  });

  return lines.join('\n');
}

export const DOC_CSS =
  "body{font-family:'Segoe UI',Arial,sans-serif;color:#1b1b1b;font-size:11.5pt;line-height:1.55;margin:48px;}" +
  '.doc-title{text-align:center;font-size:15pt;text-transform:uppercase;margin:0 0 22px;}' +
  '.doc-h2{text-align:center;font-size:13pt;text-transform:uppercase;margin:34px 0 16px;border-top:2px solid #0a3566;padding-top:18px;}' +
  '.doc-h3{font-size:11.5pt;margin:20px 0 8px;}' +
  '.doc-p{text-align:justify;margin:0 0 12px;}' +
  '.doc-list{margin:0 0 12px;padding-left:22px;}' +
  '.doc-list li{margin-bottom:6px;text-align:justify;}' +
  '.doc-table{width:100%;border-collapse:collapse;margin:8px 0 18px;font-size:11pt;}' +
  '.doc-table th,.doc-table td{border:1px solid #6b7686;padding:6px 8px;vertical-align:top;text-align:left;}' +
  '.doc-table th{background:#e9edf3;}' +
  '.doc-table td.qty{text-align:center;font-weight:bold;}' +
  '.doc-table td.cname{font-weight:bold;}' +
  '.doc-concept{margin:18px 0 4px;}' +
  '.doc-title-left{text-align:left;font-size:14pt;margin:0 0 18px;}' +
  '.doc-section{font-size:12pt;font-weight:bold;margin:20px 0 6px;}' +
  '.doc-group{font-weight:bold;margin:14px 0 4px;}' +
  '.doc-subtitle{margin:0 0 6px;font-weight:bold;}' +
  '.ph{color:#9aa3ad;font-style:italic;}' +
  '.doc-empty{color:#9aa3ad;font-style:italic;text-align:center;}';

export function buildFileBase(state: DocumentState): string {
  const e = (state.general.entidad || 'documento').trim();
  const prefix = state.docType === 'anexo' ? 'Anexo_Tecnico_' : 'Instructivo_Cotizacion_';
  return (prefix + e).replace(/[^\wáéíóúñü -]/gi, '').replace(/\s+/g, '_');
}

export function buildExportHTML(state: DocumentState): string {
  return (
    '<!doctype html>\n<html lang="es"><head><meta charset="utf-8" />' +
    `<title>${escHtml(buildFileBase(state))}</title><style>${DOC_CSS}</style></head><body>` +
    buildDocHTML(state) +
    '</body></html>'
  );
}

export function getMissingFields(state: DocumentState): MissingFieldItem[] {
  const missing: MissingFieldItem[] = [];
  const g = state.general;

  if (!g.entidad.trim()) {
    missing.push({
      id: 'entidad',
      label: 'Dependencia / entidad',
      section: 'general',
      targetId: 'f-entidad',
    });
  }

  if (state.docType === 'instructivo') {
    const checks: Array<[keyof typeof g, string, string]> = [
      ['proyecto', 'Nombre del proyecto', 'f-proyecto'],
      ['nombre', 'Nombre de quien recibe', 'f-nombre'],
      ['cargo', 'Cargo del destinatario', 'f-cargo'],
      ['direccion', 'Dirección del almacén', 'f-direccion'],
      ['correos', 'Correos de recepción', 'f-correos'],
      ['fecha', 'Fecha límite de recepción', 'f-fecha'],
      ['titulo', 'Encabezado del requerimiento', 'f-titulo'],
    ];
    checks.forEach(([key, label, targetId]) => {
      if (!String(g[key] ?? '').trim()) {
        missing.push({ id: String(key), label, section: 'general', targetId });
      }
    });
  } else {
    const checks: Array<[keyof typeof g, string, string]> = [
      ['anexoTitulo', 'Título del anexo', 'f2-anexoTitulo'],
      ['antecedentes', 'Antecedentes', 'f2-antecedentes'],
      ['descripcion', 'Descripción general', 'f2-descripcion'],
    ];
    checks.forEach(([key, label, targetId]) => {
      if (!String(g[key] ?? '').trim()) {
        missing.push({ id: String(key), label, section: 'general', targetId });
      }
    });
  }

  if (!state.concepts.length) {
    missing.push({
      id: 'no-concepts',
      label: 'Al menos un concepto en el requerimiento',
      section: 'concepts',
    });
  } else {
    state.concepts.forEach((c, idx) => {
      if (!c.name.trim()) {
        missing.push({
          id: `c-name-${c.id}`,
          label: `Concepto ${idx + 1}: falta nombre`,
          section: 'concepts',
          conceptId: c.id,
        });
      }
      if (!String(c.qty ?? '').trim() || Number(c.qty) <= 0) {
        missing.push({
          id: `c-qty-${c.id}`,
          label: `Concepto ${idx + 1}: falta cantidad`,
          section: 'concepts',
          conceptId: c.id,
        });
      }
      const hasRow = c.rows.some((r) => r.c.trim() || r.d.trim());
      if (!hasRow) {
        missing.push({
          id: `c-rows-${c.id}`,
          label: `Concepto ${idx + 1}: sin especificaciones`,
          section: 'concepts',
          conceptId: c.id,
        });
      }
    });
  }

  return missing;
}
