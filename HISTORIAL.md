# Historial de versiones

Qué se tocó, dónde y cómo en cada versión. Lo más reciente arriba.

---

## v3.2 — Botón para cambiar a skills y repos de IA

**Qué.** En Recursos, un botón alterna con transición entre el material web y las skills y repos de IA de `ctl`: repositorios, skills integradas y catálogo, con buscador.

**Dónde.** `src/pages/Dashboard.jsx` (botón y transición con framer-motion), `src/components/SkillsIA.tsx` (vista nueva) y `src/data/skills-ia.json` (datos).

**Cómo.** `skills-ia.json` es copia de `ctl/frontend/src/versiones/v4/skills/skills.json` sin las notas. La vista se carga aparte (lazy) para no engordar la carga inicial. Comprobado con `npm run build` y navegador headless: cambio de vista, pestañas y búsqueda sin errores.

---

## v3.1 — Reglas de trabajo comunes

**Qué.** Reglas comunes a todos los repos: versiones vX.Y, este historial, ramas staging y principal, sin GitHub Actions, caveman y ponytail, y nota de parche tras cada despliegue.

**Dónde.** `CLAUDE.md` (bloque entre marcas `reglas-comunes`) y `HISTORIAL.md`.

**Cómo.** Bloque igual en todos los repos; si cambia, se sustituye entre sus marcas.

---

