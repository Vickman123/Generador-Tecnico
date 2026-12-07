export type DocType = 'instructivo' | 'anexo';
export type PreviewMode = 'active' | 'instructivo' | 'anexo' | 'both';
export type EditorTab = 'general' | 'concepts';
export type MobileTab = 'general' | 'concepts' | 'preview';
export type ThemeMode = 'light' | 'dark';

export interface SpecRow {
  id: string;
  c: string;
  d: string;
}

export interface ConceptItem {
  id: string;
  name: string;
  qty: string | number;
  subtitle: string;
  referencia: string;
  group: string;
  template: string;
  rows: SpecRow[];
  collapsed?: boolean;
  warnDismissed?: boolean;
}

export interface GeneralData {
  articulo: 'la' | 'el';
  entidad: string;
  proyecto: string;
  tratamiento: string;
  nombre: string;
  cargo: string;
  genero: 'm' | 'f';
  plazo: string | number;
  vigencia: string | number;
  direccion: string;
  correos: string;
  fecha: string;
  titulo: string;
  anexoTitulo: string;
  antecedentes: string;
  descripcion: string;
  estimacion: string;
  apendiceA: string;
  apendiceB: string;
}

export interface DocumentState {
  docType: DocType;
  general: GeneralData;
  concepts: ConceptItem[];
  activeExampleId?: string | null;
}

export interface TemplateDef {
  id: string;
  label: string;
  cat: string;
  warn?: string;
  rows: Array<{ c: string; d: string }>;
}

export interface ExampleDef {
  id: string;
  chipLabel: string;
  docType?: DocType;
  general: Partial<GeneralData>;
  concepts: Array<{
    name: string;
    qty: string | number;
    subtitle?: string;
    referencia?: string;
    group?: string;
    template?: string;
    rows: Array<{ c: string; d: string }>;
  }>;
}

export interface MissingFieldItem {
  id: string;
  label: string;
  section: EditorTab;
  targetId?: string;
  conceptId?: string;
}
