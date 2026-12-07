# Generador de Anexos Técnicos · UNAM

Aplicación web moderna para generar, editar y exportar **Instructivos de cotización** y **Anexos técnicos** sincronizados en tiempo real.

**Sitio en vivo:** https://vickman123.github.io/Generador-Tecnico/

## Características principales

- **Doble formato sincronizado:** Instructivo de cotización y Anexo técnico comparten la lista de conceptos en vivo.
- **Biblioteca deslizable (`Ctrl + K`):** 44 plantillas de equipamiento UNAM con buscador, filtros por categoría y 8 ejemplos institucionales precargados.
- **Editor de conceptos avanzado:** Tarjetas tipo acordeón colapsables, reordenamiento arrastrando (Drag & Drop), duplicación, eliminación con **Deshacer**, campos contextuales y revisión interactiva de alertas (`⚠`).
- **Visor tipo documento:** Selector `Instructivo | Anexo técnico | Ambos`, zoom, pantalla completa, lista de campos pendientes con salto directo e impresión limpia a PDF.
- **Autoguardado y respaldos:** Guardado automático en `localStorage`, exportación/importación de borradores `.json`, descarga en Word (`.doc`), HTML, texto plano y respaldo móvil/webview.
- **Tema claro / oscuro manual** y barra de navegación móvil en la parte inferior.

## Desarrollo local

```bash
npm install
npm run dev
```

## Compilar para GitHub Pages

```bash
npm run build
```

El comando compila el código fuente de `src/` directamente hacia `index.html` y `assets/` en la raíz del repositorio para que GitHub Pages (rama `main / root`) publique automáticamente los cambios al hacer `git push`.
