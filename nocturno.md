# Spec: Navbar Controls (i18n & Dark Mode Integration)

## Goal
Habilitar la funcionalidad real de los botones de cambio de idioma y modo oscuro en el menú de navegación principal, conectándolos con la lógica ya existente.

## Technical Requirements
1. **Dark Mode Toggle:**
   - Crear o actualizar el botón en el menú para cambiar de tema.
   - Debe alternar la clase `dark` en la etiqueta `<html>`.
   - Persistencia: Guardar la elección usando `localStorage.setItem('theme', 'dark' | 'light')`.
2. **Language Switcher (i18n):**
   - El selector de idiomas (ES, EN, SQ, etc.) debe escuchar el evento `click` o `change`.
   - Debe importar la función `applyLang` desde nuestro archivo `i18n.js`.
   - Al seleccionar un idioma, ejecutar `applyLang(codigoIdioma)`.

## Target Files
- ÚNICAMENTE el componente de navegación principal (ej: `src/components/Navbar.astro`, `Header.astro` o el archivo equivalente en tu proyecto).

## Constraints (Token Saving)
- PARTIAL UPDATE: No reescribas el diseño actual del menú. Solo inyecta la interactividad (JavaScript/Eventos) a los botones.
- NO modifiques estilos CSS complejos, usa exclusivamente clases utilitarias de Tailwind (ej: `dark:text-white`).