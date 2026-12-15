# Auditoría teoría Java

Generado por `scripts/audit-teoria.mjs`. javac: no.

## Cierre por oleadas (2026-12-14)

### O0–O7 (corrupción / `.class` / decls)

| Oleada | Resultado | Tocados / notas |
|--------|-----------|-----------------|
| **O0** | OK | `scripts/audit-teoria.mjs`; fix `U06_InsertarArrayEnOtro`; informe vivo |
| **O1–O3** | OK | EV1 limpio |
| **O4** | OK | Arrays sin assign ilegal |
| **O5** | OK | Fix decls en repaso UT5 |
| **O6** | OK | `.class` fuera; monos legacy Polimorfismo/Abstracción/Interfaces |
| **O7** | OK | UT7–9 sin FAIL; sync |

### O8–O11 (static-class → multi-archivo)

| Oleada | Resultado | Tocados / notas |
|--------|-----------|-----------------|
| **O8** | OK | UT4: `U04_ArrayListCoches`, `U05_ArrayListConcesionario`, `U01_GenericosCaja`, `U07_Repaso` |
| **O9** | OK | UT5: dedupe U04/U06 excepciones; extract `U03_FicherosObjeto`, `U01_GuiEventos`, repasós |
| **O10** | OK | UT6: ordenación, hilos, repasós POO/hilos |
| **O11** | OK | UT7 DAO/BDOO/cierre; UT8 Spring+repaso (fix init mapas en contenedores); sync `java.ts` |

**Meta alcanzada:** `static-class` WARN = 0. Totales actuales abajo.

| ruta | oleada | OK/FAIL | nota |
|------|--------|---------|------|

Totales: OK 264, WARN 0, FAIL 0.
