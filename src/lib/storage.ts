import {
  BLANK_ANEXO_TEXT,
  DEFAULT_GENERAL,
  EXAMPLES_MAP,
  GROUPS,
  TEMPLATES,
} from '@/data/catalog';
import { createUid } from '@/lib/formatters';
import type { ConceptItem, DocType, DocumentState, ExampleDef, ThemeMode } from '@/types/document';

const STORAGE_KEY = 'generador_tecnico_unam_v2';
const THEME_KEY = 'generador_tecnico_theme_v2';

export function cloneTemplateRows(templateId: string) {
  const tpl = TEMPLATES[templateId];
  if (!tpl) {
    return [
      { id: createUid('row'), c: '', d: '' },
      { id: createUid('row'), c: '', d: '' },
    ];
  }
  return tpl.rows.map((r) => ({ id: createUid('row'), c: r.c, d: r.d }));
}

export function createConceptFromTemplate(templateId?: string): ConceptItem {
  return {
    id: createUid('cpt'),
    name: '',
    qty: '',
    subtitle: '',
    referencia: '',
    group: GROUPS[0],
    template: templateId && TEMPLATES[templateId] ? templateId : '',
    rows: templateId && TEMPLATES[templateId]
      ? cloneTemplateRows(templateId)
      : [
          { id: createUid('row'), c: '', d: '' },
          { id: createUid('row'), c: '', d: '' },
        ],
    collapsed: false,
    warnDismissed: false,
  };
}

export function buildStateFromExample(example: ExampleDef): DocumentState {
  return {
    docType: example.docType || 'instructivo',
    activeExampleId: example.id,
    general: {
      ...DEFAULT_GENERAL,
      ...example.general,
    },
    concepts: example.concepts.map((c, idx) => ({
      id: createUid('cpt'),
      name: c.name || '',
      qty: c.qty ?? '',
      subtitle: c.subtitle || '',
      referencia: c.referencia || '',
      group: c.group || GROUPS[0],
      template: c.template || '',
      rows: c.rows.map((r) => ({ id: createUid('row'), c: r.c, d: r.d })),
      collapsed: example.concepts.length > 2 && idx > 0,
      warnDismissed: false,
    })),
  };
}

export function buildBlankState(currentDocType: DocType): DocumentState {
  return {
    docType: currentDocType,
    activeExampleId: null,
    general: {
      ...DEFAULT_GENERAL,
      antecedentes: BLANK_ANEXO_TEXT.antecedentes,
      descripcion: BLANK_ANEXO_TEXT.descripcion,
    },
    concepts: [
      {
        id: createUid('cpt'),
        name: '',
        qty: '',
        subtitle: '',
        referencia: '',
        group: GROUPS[0],
        template: '',
        rows: [
          { id: createUid('row'), c: '', d: '' },
          { id: createUid('row'), c: '', d: '' },
          { id: createUid('row'), c: '', d: '' },
        ],
        collapsed: false,
        warnDismissed: false,
      },
    ],
  };
}

export function loadInitialState(): { state: DocumentState; restored: boolean } {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<DocumentState>;
      if (parsed && parsed.general && Array.isArray(parsed.concepts)) {
        const sanitized: DocumentState = {
          docType: parsed.docType === 'anexo' ? 'anexo' : 'instructivo',
          activeExampleId: parsed.activeExampleId ?? null,
          general: {
            ...DEFAULT_GENERAL,
            ...parsed.general,
          },
          concepts: parsed.concepts.map((c) => ({
            id: c.id || createUid('cpt'),
            name: c.name || '',
            qty: c.qty ?? '',
            subtitle: c.subtitle || '',
            referencia: c.referencia || '',
            group: c.group || GROUPS[0],
            template: c.template || '',
            rows: Array.isArray(c.rows) && c.rows.length
              ? c.rows.map((r) => ({
                  id: r.id || createUid('row'),
                  c: r.c || '',
                  d: r.d || '',
                }))
              : [{ id: createUid('row'), c: '', d: '' }],
            collapsed: Boolean(c.collapsed),
            warnDismissed: Boolean(c.warnDismissed),
          })),
        };
        return { state: sanitized, restored: true };
      }
    }
  } catch {
    // Ignore corrupted storage and fall back to default example
  }

  return { state: buildStateFromExample(EXAMPLES_MAP.fmvz), restored: false };
}

export function saveStateToStorage(state: DocumentState): boolean {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    return true;
  } catch {
    return false;
  }
}

export function loadInitialTheme(): ThemeMode {
  try {
    const saved = window.localStorage.getItem(THEME_KEY);
    if (saved === 'light' || saved === 'dark') return saved;
  } catch {
    // ignore
  }
  if (typeof window !== 'undefined' && window.matchMedia?.('(prefers-color-scheme: dark)').matches) {
    return 'dark';
  }
  return 'light';
}

export function saveTheme(theme: ThemeMode): void {
  try {
    window.localStorage.setItem(THEME_KEY, theme);
  } catch {
    // ignore
  }
}

export function isLikelyMobileOrWebView(): boolean {
  if (typeof navigator === 'undefined') return false;
  const ua = navigator.userAgent || '';
  return /Android|iPhone|iPad|iPod|WhatsApp|FBAN|FBAV|Instagram|Line|MicroMessenger|wv\)/i.test(ua);
}
