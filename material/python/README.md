# Python — Clases particulares

Ubicación en este monorepo: **`material/python/`** (agustinmarquez.dev). El remoto [ClasesParticulares](https://github.com/Agu1406/ClasesParticulares) queda como archivo histórico.

Material de Python organizado **como `java/`**: evaluaciones **EV1–EV3**, unidades **UT1–UT9** continuas, subtemas `u01…`, `teoria/`, `ejercicios/`, `practicas/`.

**Normativa de referencia:** curso de especialización RD 566/2024 (`BOE-2024-06-20-RD-566-curso-especializacion-python.md`). **Objetivo del repo:** profundidad y extensión **equivalente o superior** al módulo 0485 en Java (`../java/`), no limitarse al mínimo de 215 h del BOE estatal.

**Familia espejo:** `java` ↔ `python` ↔ `csharp` ↔ `cpp`. Canon de carpetas/nombres: [`../java/README.md`](../java/README.md).

- **Fase A (hecha):** estructura EV1–EV3 y nomenclatura de `practicas/` alineadas (carpetas sin guiones; CES en `ev3/ut6/…`).
- **Fase B (pendiente):** paridad de contenido bidireccional con Java (Java→Python y exclusivos Python→Java, p. ej. NumPy/pandas).

## Requisitos

- Python 3.10+ (recomendado 3.11 o 3.12)
- IDE: VS Code, PyCharm o IntelliJ (`src/` = Sources Root)

## Estructura

```
python/
├── BOE-2024-06-20-RD-566-curso-especializacion-python.md
├── README.md
├── esqueleto/                  ← arbol vacio espejo de src/ (EV1–EV3, con EX1/EX2/EX3)
├── sevilla/                    ← depósito original (PDFs ya copiados a practicas/)
├── ignorar/                    ← material ajenos / no pedagógico activo
└── src/
    ├── ordenaryborrar/         ← depósito Elche / pendientes de clasificar
    ├── ev1/    EX1, UT1–UT3   (fundamentos, control, strings)
    ├── ev2/    EX2, UT4–UT5   (colecciones + datos, POO/IO)
    └── ev3/    EX3, UT6–UT9   (POO avanzada, persistencia, web, PF)
```

`esqueleto/` copia las carpetas de `src/` sin `ordenaryborrar`, sin codigo y sin enunciados. Detalle en [`esqueleto/README.md`](esqueleto/README.md).


### Mapa UT ↔ Java (paridad)

| UT | Carpeta Python | Equivalente Java | Estado material |
|----|----------------|------------------|-----------------|
| **UT1** | `ut1_fundamentospython` | `ut1_fundamentosjava` | Teoría U01–U03 |
| **UT2** | `ut2_controlflujometodos` | `ut2_controlflujometodos` | Condicionales, bucles, funciones, validación entrada U01–U05 + E01–E06. Práctica `ejsfpr` en `u05repaso` |
| **UT3** | `ut3_strings` | `ut3_stringsyenvolventes` | U01–U06 (índices, inmutabilidad, métodos, f-strings/`:<^>`, join, repaso) + E01–E12 |
| **UT4** | `ut4_colecciones` | `ut4_colecciones` + NumPy/pandas (5101) | Listas U01–U06 + E01–E12; tuplas U01–U05 + E01–E10; dicts U01–U06 + E01–E12; `u04numpy`/`u05pandas`/`u06repaso`; práctica Sevilla gestor |
| **UT5** | `ut5_pooexcepcionesio` | `ut5_pooexcepcionesio` | POO U01–U07 + E01–E10 + `tiendacompra`; excepciones U01–U07 + E01–E15; ficheros U01–U07 + E01–E11; examen Elche UMH (`u04examenes`) |
| **UT6** | `ut6_pooavanzadaestructuras` | `ut6_pooavanzadaestructuras` | u01 herencia/polimorfismo/ABC + prácticas CES; Sevilla ampliación; u02–u05 stub |
| **UT7** | `ut7_persistenciaapi` | `ut7_persistenciajdbcapi` | **u01sqlite** (teoría+E01–E08); resto esqueleto |
| **UT8** | `ut8_frameworksweb` | `ut8_frameworksspring` | **u01flask** (teoría+E01–E08); u02 esqueleto |
| **UT9** | `ut9_programacionfuncional` | `ut9_programacionfuncional` | **u01lambda** + **u02streams**; resto esqueleto |

### Convención (igual que Java)

- **UT:** `ut{N}_{nombre}` (`ut4_colecciones`, `ut5_pooexcepcionesio`, …).
- **Subtema:** `u{NN}{nombre}` (`u01listas`, `u02excepciones`, …).
- **Último subtema de cada UT:** `u{NN}examenes` o `u{NN}repaso` según bloque (legacy `u04repaso` hasta migrar).
- **Teoría:** `U{NN}_{NombreIntro}.py` ejecutables con explicación en docstring.
- **Ejercicios:** `ejercicios/pendientes/` y `resueltos/` — pares `E{NN}_*_Pendiente.py` / `_Resuelto.py`.
- **Prácticas de centro:** carpeta `{comunidad}{centro}{nombre}/` **sin guiones**; enunciados kebab-case en la raíz del proyecto.

### Prácticas CES (Juan Pablo Segundo)

En `ev3/ut6_pooavanzadaestructuras/u01herenciapolimorfismo/practicas/` (misma ruta relativa que Java/C#/C++):

- `madridcesjuanpablosegundocentralita`
- `madridcesjuanpablosegundofiguras`
- `madridcesjuanpablosegundotrabajadores`
- `madridcesjuanpablosegundoalumnos`

### Material Sevilla (IES Velázquez)

| Enunciado | Ubicación en `src/` |
|-----------|---------------------|
| Gestor de tareas básico | `ev2/ut4_colecciones/u01listas/practicas/sevillaiesvelazquezgestortareasbasico/` |
| Ejercicio ampliación Python | `ev3/ut6_pooavanzadaestructuras/u01herenciapolimorfismo/practicas/sevillaiesvelazquezejercicioampliacionpython/` |
| Examen Elche UMH (Ing. Mecánica) | `ev2/ut5_pooexcepcionesio/u04examenes/practicas/elcheumhingenieriamecanica/` |
| Simulacros 1.ª eval (`E01`–`E08`) | `ev1/EX1/` |
| Simulacros 2.ª eval (`E01`–`E05`) | `ev2/EX2/` |

Origen Sevilla: `python/sevilla/documentos/` (copia de referencia). Origen Elche: `python/src/ordenaryborrar/` (T5-P2, T5-P3, examen). Simulacros: adaptados desde Java `EX1` y `EX2`. `ev3/EX3/` existe y aún no tiene exámenes de Python.

## Módulos BOE 566/2024 → UT

| Código BOE | Contenido | UT principal |
|------------|-----------|--------------|
| 5098 | Entornos y sintaxis | UT1 |
| 5099 | Estructuras de control | UT2 |
| 5100 | POO | UT5 (+ UT6) |
| 5101 | Análisis de datos | UT4 (`u04numpy`, `u05pandas`) |

## Roadmap

### Fase A — estructura (hecha)

- [x] Estructura UT1–UT9 y subtemas espejo de Java
- [x] Prácticas CES bajo `ev3/ut6/…` (paridad de ruta con Java/C#/C++)
- [x] Carpetas de `practicas/` sin guiones; enunciados kebab-case
- [x] Depósitos `sevilla/`, `ignorar/`, `src/ordenaryborrar/` documentados (no se mezclan con el árbol EV)

### Fase B — contenido bidireccional (en curso)

- [x] C++ EV2 + UT6 u01 desde C# (familia espejo)
- [x] Python UT9 `u01lambda` + `u02streams` desde Java (PF)
- [x] C# UT9 `u01lambda` (LINQ/lambdas) espejo Python/Java
- [x] C++ UT9 `u01lambda` (STL lambdas/algoritmos)
- [x] Python UT7 `u01sqlite` (sqlite3 ↔ JDBC pedagógico)
- [x] C# UT7 `u01sqlite` (ADO.NET + Microsoft.Data.Sqlite)
- [x] Python UT8 `u01flask` (rutas/JSON ↔ Spring pedagógico)
- [x] C# UT8 `u01minimalapis` (ASP.NET ↔ Flask)
- [ ] Paridad de volumen con Java (resto EV3)
- [ ] Propagar exclusivos Python (NumPy, pandas, Flask, …) hacia Java/C#/C++ cuando tenga sentido
- [ ] Diagnóstico de nivel (`src/diagnostico/`, como Java)
- [ ] UT7 ampliar (u02 SQL, DAO); UT8 repaso; UT9 optional/principios
- [ ] C# UT8 ampliar u02; C++ UT7 persistencia
- [ ] Prácticas Sevilla Java portadas o equivalentes (alquiler → UT6, colegio → UT7)

## Ejecutar

```powershell
cd python/src/ev1/ut1_fundamentospython/u02tiposvariables/teoria
python introduccion.py
```

## Contacto

agu1406@outlook.es
