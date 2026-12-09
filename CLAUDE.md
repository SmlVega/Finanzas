# CLAUDE.md

## Sobre este proyecto
App web de finanzas personales: ingresos, gastos por categoría, pagos recurrentes, ahorros,
resúmenes semanal y mensual, y plan de ahorro. HTML + CSS + JavaScript puro (módulos ES), sin
dependencias ni Node.js. Los datos se guardan en `localStorage`.

## Cómo trabajar con el usuario (IMPORTANTE)
- El usuario está **aprendiendo a programar desde cero** (nivel básico) y a usar Claude Code y Git.
- **Guiar, no hacer todo**: explicar el concepto, dar pasos y pistas, y dejar que el usuario escriba
  la mayor parte del código en VS Code. Dar la solución completa solo si la pide.
- Al revisar su código: explicar errores y mejoras; no reescribirlo sin permiso.
- El usuario hace sus propios commits y push; enseñarle los comandos y qué hacen.
- Responder en español, con lenguaje sencillo.
- **Apuntes de repaso**: al terminar cada tema o lección, añadir lo aprendido a `apuntes/apuntes.md`
  (ordenado, con tablas de comandos y ejemplos) y regenerar el Word con `python apuntes/generar_docx.py`.
  El `.md` es la fuente; no editar el `.docx` a mano.

## Convenciones de código
- Nombres de variables, funciones y archivos en español (`guardarDatos`, `movimientos.js`).
- Un archivo por responsabilidad dentro de `js/`; configuración (categorías, moneda) en `js/config.js`.
- Funciones pequeñas que hacen una sola cosa; comentarios que explican el porqué.

## Cómo ejecutar
Los módulos JS necesitan un servidor local: extensión **Live Server** de VS Code
(clic derecho en `index.html` → "Open with Live Server") o `python -m http.server 8000`
y abrir http://localhost:8000.
