# Guión de clase — PEC-2 Calidad del Software (UNED)

**Clase con David:** 15 dic, 11:00 (práctica CS / PEC-2).  
**Proyectar en la web:** [`/clase-pec2`](https://agustinmarquez.dev/clase-pec2) (local: `http://localhost:3000/clase-pec2`) — temporal, noindex.  
**Uso:** proyectar o seguir en pantalla mientras das la clase.  
**Fuente oficial:** `PEC2 CALIDAD2026-2027 (1).pdf` (curso 2026-2027).  
**Alcance de la PEC:** calidad de producto (UD2) con ISO/IEC 25010 + evaluación 25040 (solo actividades 1 y 2).  
**Detalle escrito:** [`clase-pec2-ejemplo-relleno.md`](clase-pec2-ejemplo-relleno.md). Él no entrega la web ni el Markdown tal cual; reescribe sin IA.

---

## Enlaces a abrir en pestañas

| Qué | URL / archivo |
|-----|----------------|
| Enunciado | PDF PEC-2 (pág. 4 = tabla DNI; no inventar rangos) |
| Modelo 25010 / familia 25000 | https://iso25000.com/ |
| Evaluación 25040 | https://iso25000.com/index.php/normas-iso-25000/iso-25040 |
| Analogía “definir → diseñar” (metáfora, no la norma) | https://agustinmarquez.dev/proceso |
| Analogía umbral paso/fallo (tests de aula ≠ 25040) | https://agustinmarquez.dev/clases/java/test |

---

## A) Guión 2 horas (reloj)

| Bloque | Min | Qué hacéis |
|--------|-----|------------|
| 0 Arranque | 10 | Abrir PDF + iso25000.com. Reglas: DNI correcto, no IA, ≤10 págs, 20 % nota, error de método = suspenso. |
| 1 Método DNI | 20 | Calcular juntos los 3 grupos (6 últimas cifras, de dos en dos). Proyectar **tabla pág. 4**. Anotar en pizarra las 3 subcaracterísticas. |
| 2 Problema crítico | 35 | Inventar empresa + herramienta. Filtro: «si falla esta subcar., ¿hay daño grave (vidas, dinero, legal, operación)?». Si solo es “conveniente”, no vale. |
| 3 Evaluación 25040 | 35 | Actividad 1 (Definir) y Actividad 2 (Diseñar): métricas con fórmula, tipo de herramienta sin marcas, condiciones de medida, umbrales. |
| 4 Ejemplo numérico | 15 | Elegir **una** métrica; datos hipotéticos; calcular; aplicar regla; decisión + límites. |
| 5 Cierre | 5 | Checklist entrega + nombre `PEC2_APELLIDOS_NOMBRE.pdf`. |

**Suma:** 120 min.

### Notas por bloque

**0 — Arranque (10 min)**  
- Entrega: 10–23 dic 2026; un PDF; individual.  
- Estructura aconsejada por el equipo docente (pág. 9 del PDF): DNI → problema → 25040 Act.1 → Act.2 → ejemplo.  
- Consultas oficiales: foro PEC2 o `javier@issi.uned.es`.

**1 — Método DNI (20 min)**  
1. Quitar letras del DNI / NIE.  
2. Seis últimas cifras.  
3. Tres grupos de dos dígitos.  
4. Cada grupo → característica/subcaracterística según **tabla del PDF**.  
5. Si dos grupos iguales: elegir al azar y documentarlo.  
Ejemplo del PDF (solo para enseñar el método): DNI `12345678G` → `34` / `56` / `78` → Interacción/Protección errores usuario; Fiabilidad/Tolerancia a fallos; Mantenibilidad/Capacidad de ser modificado.

**2 — Problema crítico (35 min)**  
Pedir al alumno (en voz alta o borrador):  
1. Un párrafo: negocio de la empresa imaginaria.  
2. ≤1 cara: finalidad, funciones clave, arquitectura / hardware si aplica.  
3. Por **cada** subcaracterística: por qué es esencial y crítica **en esa herramienta** (ejemplo PDF: fiabilidad en app de compuertas de presa sí; “fiabilidad en toda app” no).

**3 — 25040 Act.1 y Act.2 (35 min)**  
Rellenar tablas en pizarra o documento compartido (ver plantilla abajo).  
- Métricas con fórmula si la hay.  
- Herramienta = **tipo** y capacidades (no nombres comerciales).  
- Condiciones: inicio, fin, carga, entorno.  
- Umbrales y reglas de decisión concretas.  
- Menos métricas bien tratadas > muchas superficiales.  
- La empresa evaluadora puede ver código y resultados de pruebas; no tiene que ejecutar ella todas las pruebas del desarrollador.

**4 — Ejemplo práctico (15 min)**  
Una sola métrica: toma de datos → números inventados → valor → criterio → decisión → limitaciones de la conclusión.

**5 — Cierre (5 min)**  
Pasar el checklist de la sección D.

---

## B) Mapas para el proyector

### ISO/IEC 25010 — calidad de producto (árbol corto)

El alumno **marca solo las 3** que salgan del DNI. Lista orientativa (nombres habituales del modelo; contrastar con el PDF / iso25000.com):

- **Adecuación funcional** — completitud, corrección, pertinencia  
- **Eficiencia de desempeño** — comportamiento temporal, uso de recursos, capacidad  
- **Compatibilidad** — coexistencia, interoperabilidad  
- **Usabilidad / Capacidad de interacción** — reconocibilidad, aprendibilidad, operabilidad, protección frente a errores de usuario, estética, accesibilidad  
- **Fiabilidad** — madurez, disponibilidad, tolerancia a fallos, recuperabilidad  
- **Seguridad** — confidencialidad, integridad, no repudio, responsabilidad, autenticidad  
- **Mantenibilidad** — modularidad, reusabilidad, analizabilidad, capacidad de ser modificado, capacidad de ser probado  
- **Portabilidad** — adaptabilidad, instalabilidad, capacidad de ser reemplazado  

*(Si el PDF usa “Capacidad de interacción” en lugar de “Usabilidad”, usar la nomenclatura del enunciado.)*

### ISO/IEC 25040 — evaluación (solo lo que pide la PEC)

```text
[1 Definir la evaluación]  →  [2 Diseñar la evaluación]
         ↑                              ↑
    requisitos, alcance,          métricas, métodos,
    partes interesadas…           herramientas, plan
```

**Fuera de alcance de esta PEC:** ejecutar la evaluación y concluir/informar (actividades posteriores de la norma). Hoy solo se **define** y se **diseña**.

Analogía con la web (dejar claro que es metáfora):  
`/proceso` ≈ ordenar el trabajo antes de construir.  
`/clases/java/test` ≈ “hay un número y un criterio de OK/KO”.

---

## C) Plantilla de índice (memoria ≤ 10 páginas)

| Págs (orientativo) | Apartado |
|--------------------|----------|
| 1 | Portada (`PEC2`, nombre, DNI, curso) |
| 1 | Índice |
| 1 | Documento identificativo + cálculos de los 3 grupos + subcaracterísticas |
| 1–2 | Empresa, herramienta, funciones; por qué cada subcar. es crítica |
| 1–2 | 25040 Actividad 1 — Definir la evaluación (las tareas de la norma) |
| 2–3 | 25040 Actividad 2 — Diseñar la evaluación (tabla de métricas) |
| 1 | Ejemplo práctico (una métrica, datos, decisión, límites) |

**Tabla sugerida para Act. 2** (una fila por métrica / subcaracterística):

| Subcaracterística | Métrica (nombre + fórmula) | Datos que hace falta | Tipo de herramienta | Condiciones de medida | Umbral / regla de decisión |
|-------------------|----------------------------|----------------------|---------------------|------------------------|----------------------------|
| … | … | … | … | … | … |

---

## D) Checklist anti-suspenso

- [ ] DNI / documento es el real del alumno (la UNED lo comprueba).  
- [ ] Cálculo de grupos documentado; solo esas 3 subcaracterísticas.  
- [ ] Si hubo grupo repetido, está escrito cómo se resolvió.  
- [ ] Cada subcaracterística es **esencial y crítica** en el escenario (no genérica).  
- [ ] Problema original (no copiado de otro compañero).  
- [ ] 25040 Act.1 y Act.2 estructuradas como la norma (tareas).  
- [ ] Cada métrica: fórmula (si aplica) + herramienta tipo + condiciones + umbral.  
- [ ] Sin marcas comerciales de herramientas.  
- [ ] Ejemplo práctico con números y decisión.  
- [ ] Sin uso de IA en la memoria (norma de la PEC).  
- [ ] ≤ 10 páginas (portada + índice incluidos).  
- [ ] Nombre de fichero: `PEC2_APELLIDOS_NOMBRE.pdf`.

---

## E) Frases cortas para la pizarra

1. **DNI manda** las subcaracterísticas; no se eligen “las que molan”.  
2. **Crítico** ≠ “está bien tenerlo”.  
3. **Métrica** = qué mides + cómo + con qué regla decides.  
4. **Evaluador** diseña la medida; no inventa productos de software de laboratorio.  
5. **Síntesis:** tablas y gráficos > párrafos largos (tope 10 págs).

---

## Después de hoy (no bloquea esta clase)

Si quieres material permanente en agustinmarquez.dev (ficha `/clases/…` o apuntes), otra oleada con `DESIGN.md` y catálogo. Este fichero basta para proyectar hoy.
