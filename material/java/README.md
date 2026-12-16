# Java - Clases particulares (DAM/DAW)

Ubicacion en este monorepo: **`material/java/`** (agustinmarquez.dev). El remoto [ClasesParticulares](https://github.com/Agu1406/ClasesParticulares) queda como archivo historico. Teoria web: regenerar con `frontend/scripts/material-to-teoria-java.mjs`.

Material de **Programacion (0485)** organizado por evaluaciones y unidades. Normativa: `BOE-2023-06-03-RD-405-modulo-0485-programacion.md`.

Este `README.md` es la **guia canonica** de carpetas, nomenclatura y estructura EV/UT para la familia espejo.

**Familia espejo (mismo mapa UT1–UT9 / EV1–EV3):**

- [`python/`](../python/README.md) — RD 566/2024 + paridad pedagogica
- [`csharp/`](../csharp/README.md) — .NET / C#
- [`cpp/`](../cpp/README.md) — g++ / STL

Otros modulos relacionados (temario propio, no espejo UT1–UT9 de Programacion 0485):

- [`javafx/`](../javafx/README.md) — interfaces JavaFX (Gradle, JDK 21)
- [`tests/`](../tests/README.md) — tests interactivos HTML

**Roadmap de paridad:**

- **Fase A (hecha):** estructura y convenciones alineadas en python/csharp/cpp (canon = este README).
- **Fase B (pendiente):** contenido bidireccional — primero propagar de Java al resto (donde el lenguaje lo permita); despues regalar a Java (y al resto) lo exclusivo de cada lenguaje (p. ej. NumPy/pandas en Python).

**Volumen aproximado:** ~1396 clases `.java`, 78 proyectos en `practicas/`, 63 PDF.

**Documentacion:** las explicaciones van en los propios `.java` (JavaDoc, comentarios multilinea y de linea). En la raiz del modulo solo hay **dos** archivos Markdown de documentacion: este `README.md` y `BOE-2023-06-03-RD-405-modulo-0485-programacion.md`. Los `.md` dentro de `practicas/` son **enunciados** de ejercicios, no documentacion general.

**Diagnostico de nivel:** `src/diagnostico/ejercicios/pendientes/` — `Diagnostico01` … `Diagnostico38` (_SIN_RESOLVER / _RESUELTO). Instrucciones para el alumno en el JavaDoc de cada clase. Indice: `diagnostico.DiagnosticoNivelIntro`.

## Estructura

```
java/
├── BOE-2023-06-03-RD-405-modulo-0485-programacion.md
├── README.md
├── .cursor/rules/          # estilo-codigo-aula, ejercicios-javadoc, enunciados-practicas/examenes
└── src/                    # Sources Root en IntelliJ
    ├── diagnostico/        # 38 ejercicios de nivel + DiagnosticoNivelIntro
    ├── recuperacionordinaria/   # examen ordinario (ej. 1, 2, 4, 5); ej. 3 en javafx/
    ├── ev1/                RA1-RA3  (EX1, ut1, ut2, ut3)
    ├── ev2/                RA4-RA6  (EX2, ut4, ut5)
    └── ev3/                RA7-RA9  (EX3, ut6, ut7, ut8, ut9/pf)
```

### Simulacros por evaluacion (`EXN`)

Dentro de cada `evN`, la carpeta **`EX1` / `EX2` / `EX3`** (3 caracteres, hermana de las `ut*`) concentra los **simulacros de evaluacion**. Por orden alfabetico queda **antes** que las UT.

- `ev1/EX1/` — `ExamenRA2` (`E01`–`E10`, numeración propia de la 1.ª eval)
- `ev2/EX2/` — `E01`–`E04` banco (E03 = `E03_Examen` piloto ArrayList+excepciones), `E05`–`E08` Galicia; numeración propia de la 2.ª eval
- `ev3/EX3/` — `ExamenRA3ev` Modelos A/B (`E01`–`E02`); examenes de centro de 3EV siguen en `u08examenes` / practicas de UT

En cada ejercicio: `Main.java` (sin resolver) y `Done.java` (resuelto). Fuentes: `EXN/FUENTES.md`.

### Convencion por subtema (EV1, EV2, EV3)

Cada **UT** lleva prefijo de orden y nombre: `ut{N}_{nombre}` (p. ej. `ut1_fundamentosjava`, `ut2_controlflujometodos`). Cada **subtema** bajo la UT: `u{NN}{nombre}` (p. ej. `u01entornojvmjdk`, `u02condicionales`).

**Ultimo subtema de cada UT (objetivo):** `u{NN}examenes` (p. ej. en UT6: `u08examenes`). Ahi van examenes de centro (distintos del banco `EXN`). Hoy solo UT6 lo implementa; el resto usa `u04repaso` / `u05repaso` como **legacy** hasta migrarlo.

**Excepcion UT3:** `ut3_stringsyenvolventes` no tiene subtemas `u01…`; lleva `teoria/`, `ejercicios/` y `practicas/` directamente bajo la UT (bloques `U01_`, `U02_`… en teoria).

Carpetas habituales por subtema tematico:

| Carpeta | Contenido |
|---------|-----------|
| `teoria/` | Bloques en orden `U01_`, `U02_`, `U03_`… (orden didactico; prefijo `U` en clases de teoria) |
| `ejercicios/` | Solo `pendientes/` y `resueltos/` con el mismo ejercicio pareado (ver nomenclatura abajo) |
| `practicas/` | Una carpeta por proyecto. **Estructura plana** (PDF + `_SIN_RESOLVER` / `_RESUELTO` en la raiz). **Excepcion** en `u{NN}examenes`: PDF en la raiz del proyecto + subcarpetas `pendiente/` y `resuelto/` (como `internotpppsalesanalytics`) |

**Nomenclatura de ejercicios** (conviven dos patrones en transicion):

| Patron | Estado | Ejemplo |
|--------|--------|---------|
| `E{NN}_{Nombre}_Pendiente.java` / `_Resuelto.java` | **Objetivo (nuevo)** — adoptado parcialmente en EV1 | `E01_SumarNumeros_Pendiente.java` |
| `Ejercicio{NN}_…_SIN_RESOLVER.java` / `_RESUELTO.java` | **Legacy (mayoria)** | `Ejercicio01_Arrays_SIN_RESOLVER.java` |

Al migrar un subtema, renombrar al patron nuevo. Puede haber mezcla dentro del mismo subtema (p. ej. condicionales).

El `package` de cada `.java` coincide con la ruta bajo `src/` (sin guiones en carpetas con codigo). Ejemplo:

```java
// src/ev2/ut4_colecciones/u01arrays/ejercicios/pendientes/Ejercicio01_Arrays_SIN_RESOLVER.java
package ev2.ut4_colecciones.u01arrays.ejercicios.pendientes;
```

### practicas/ (centro + enunciado + solucion)

```
practicas/
└── madridiescalderonbarcaquinielas/
    ├── madrid-iescalderonbarca-quinielas-i.pdf
    ├── madrid-iescalderonbarca-quinielas-ii.pdf
    ├── Quinielas_SIN_RESOLVER.java
    └── Quinielas_RESUELTO.java
```

- **Carpeta de proyecto:** identificador Java valido (sin guiones): `{comunidad}{centro}{nombrepractica}`  
  Ejemplo: `madridiescalderonbarcaquinielas`, `madridiesrosachacelcondicionales`.
- **Enunciados** (PDF, DOCX, MD…): convencion unificada descrita abajo.
- **Estructura plana obligatoria:** todo en la raiz de la carpeta del proyecto (enunciados, `.java`, `.sql`, `.dat`, `hibernate.cfg.xml`, etc.). **Sin subcarpetas** (`fase1/`, `dao/`, `Objetos/`, `datos/`, …).
- Si un enunciado tiene varias fases o tecnologias distintas → **carpetas hermanas** en `practicas/` (p. ej. `sevillaiesvelazquezalquilerfase1`, `examen3evbibliotecacomunidadjdbchibernate`, `examen3evbibliotecacomunidadjdbcjdbc`).
- Proyectos Eclipse/Maven de referencia del centro: en `javafx/src/ignorar/referencia-centros/` (no dentro de `practicas/` ni en este modulo).
- Sin subcarpetas `sin_resolver/` ni `resueltos/` dentro del proyecto (salvo excepcion de examenes; ver abajo).

En JavaDoc puede decirse «funcion»; en rutas y nombres de clase use **metodos**, no `funciones`.

### Examenes (`u{NN}examenes/practicas/`)

El ultimo subtema de cada UT usa la carpeta **`practicas/`** (igual que el resto de subtemas), no una carpeta `examenes/` aparte.

**Implementado hoy:** solo UT6 tiene `u08examenes`. Proyectos en `ev3/ut6_pooavanzadaestructuras/u08examenes/practicas/`:

- `madridiesrosachacelenunciadov6/` (3 ejercicios)
- `madridiesrosachacel14mar2024/` (2 ejercicios)
- `madridiesrosachacel15abril2024/` (2 ejercicios)
- `madridiesrosachacelmarzo2023/` (1 ejercicio)
- `madridiesrosachacelsinfecha/` (solo PDF enunciado)
- `madridcesjuanpablosegundoext5/` (CES Juan Pablo EX-T5)
- `madridcesjuanpablosegundoext7/` (CES Juan Pablo EX-T7)
- `madridiescalderonbarcaexamen1/` (enunciado `.md`)

**Bancos tipo libres / convocatoria mezclada** (do-while, arrays, excepciones… no solo POO UT6) **no** van en `u08examenes`. Van en `u05repaso/practicas/` de la EV adecuada (p. ej. Canaveral junto a `pruebaslibres*` en EV2).

```
u08examenes/
└── practicas/
    └── madridiesrosachacelenunciadov6/
        ├── madrid-iesrosachacel-examenes-enunciado-v6.pdf
        ├── pendiente/
        │   ├── ejercicio_1/   → {@code Main.java}
        │   ├── ejercicio_2/   → {@code Main.java}
        │   └── ejercicio_3/   → {@code Main.java}
        └── resuelto/
            ├── ejercicio_1/
            ├── ejercicio_2/
            └── ejercicio_3/
```

Referencia identica en forma: `…/internotpppsalesanalytics/` (`pendiente/` + `resuelto/` + enunciado en la raiz).

- **Carpeta de proyecto:** `{comunidad}{centro}{identificador}` (misma convencion que otras `practicas/`).
- **Package:** `…u08examenes.practicas.madridiesrosachacelenunciadov6.resuelto.ejercicio_1` (cada ejercicio en su subcarpeta; un `main` por ejercicio).
- Regla Cursor: `.cursor/rules/enunciados-examenes.mdc`.

### Recuperacion ordinaria

Examen completo en un solo proyecto (`internorecuperacionordinaria`), con estructura de examen (`pendiente/` + `resuelto/` por `ejercicio_NN`).

| Ruta | Contenido |
|------|-----------|
| `src/recuperacionordinaria/internorecuperacionordinaria/` | Enunciado + ejercicios 1, 2, 4 y 5 |
| [`javafx/src/recuperacionordinaria/`](../javafx/src/recuperacionordinaria/README.md) | Ejercicio 3 (GUI + serializacion) |

| Ejercicio | Tema | Ejecutar (resuelto) |
|-----------|------|---------------------|
| `ejercicio_01_conservatorio` | POO abstracta + interfaces | `Main` |
| `ejercicio_02_hardware` | POO herencia + polimorfismo | `Main` |
| `ejercicio_04_rachas` | Map, List, Set | `Torneo` |
| `ejercicio_05_matriculas` | List, Map, validacion | `Coches` |
| `javafx/…/ejercicio_03_detectives` | FXML + `ObjectOutputStream` | `DetectivesApp` |

Enunciado: [`recuperacion-ordinaria-enunciado.md`](src/recuperacionordinaria/internorecuperacionordinaria/recuperacion-ordinaria-enunciado.md). PDF opcional del centro: `internorecuperacionordinaria/recuperacion-ordinaria.pdf`.

Indice detallado: [`src/recuperacionordinaria/README.md`](src/recuperacionordinaria/README.md).

### PDF y enunciados (convencion de nombres)

**Origen de la convencion:** este `README.md`. Replicada en `.cursor/rules/enunciados-practicas.mdc`, `.cursor/rules/enunciados-examenes.mdc`, `.cursor/rules/estilo-codigo-aula.mdc` y la skill `material-java-aula`. El README es la **guia canonica**.

**Reglas transversales (todos los roles):** solo minusculas, ASCII y guiones `-` (nunca espacios, tildes, `(1)`, `Prog04…`, `_` de codigo de centro ni `--` doble). Preferir `.pdf`; `.md` solo material propio.

**PDF propio / generado por nosotros (no atribuible a otro centro):** siempre prefijo **`madrid-agustinmarquezdev-`**. El prefijo `madrid-iesarquitectoventurarodriguez-` solo si el PDF es realmente de ese centro. Prohibido en PDF: `interno-`, `desconocido` u otros placeholders. Los `.md` de plantillas `ejemplointerno…` siguen con `interno-ejemplo-` / `interno-tpp-`.

| Rol | Patron | Ejemplo |
|-----|--------|---------|
| Practicas / examenes de centro | `{comunidad}-{centro}-{nombre}.pdf` | `madrid-iesrosachacel-condicionales-ejercicios.pdf` |
| Teoria / apunte de centro | `{comunidad}-{centro}-{tema}-teoria.pdf` | `santiago-usc-herencia-teoria.pdf` |
| Materiales / autoaval / anexos | `{comunidad}-{centro}-{codigo-o-tema}.pdf` | `galicia-cifprodolfouchapineiro-t1z-autoaval.pdf` |
| PDF propio / guia propia (titular) | `madrid-agustinmarquezdev-{tema}.pdf` | `madrid-agustinmarquezdev-guia-estudio-primera-evaluacion-ut1-ut4.pdf` |
| Plantilla interna (`ejemplointerno…`, sinteticos del repo) | `interno-ejemplo-…` / `interno-tpp-…` (solo `.md`) | `interno-ejemplo-condicionales.md` |

Web publica (`frontend/public/clases/{slug}/`): kebab del producto (p. ej. `simulacro-ejercicios-soluciones.pdf`). PDFs de otras asignaturas fuera de `material/java` no usan este prefijo CCAA-centro.

#### Practicas y examenes (`practicas/`)

```
{comunidad}-{centro}-{nombre-practica}.{extension}
```

| Parte | Reglas | Ejemplos |
|-------|--------|----------|
| **comunidad** | CCAA o ambito, minusculas, sin tildes | `madrid`, `valenciana`, `sevilla`, `alicante`, `valladolid`, `salamanca`, `interno` |
| **centro** | Tipo + nombre del centro, pegado, sin guiones internos | `iescalderonbarca`, `iesrosachacel`, `iesarquitectoventurarodriguez`, `agustinmarquezdev` (material propio), `cesjuanpablosegundo`, `iesvelazquez`, `ua`, `uax`, `epig`, `cifprodolfouchapineiro` |
| **nombre-practica** | Tema en kebab-case (palabras separadas por `-`) | `quinielas-i`, `ejercicios-funciones`, `practica-libros`, `examen-1-evaluacion`, `u2a1-seleccion` |
| **extension** | Preferir **PDF** para enunciados oficiales del centro; `md` solo para material propio del repo | `.pdf`, `.docx` (pendiente de convertir), `.md` |

- Varios enunciados en la misma carpeta: distintos `{nombre-practica}` (`…-condicionales-extra`, `…-condicionales-ejercicios-if`).
- El prefijo `{comunidad}-{centro}-` debe coincidir con la carpeta del proyecto (sin el sufijo del nombre corto de practica).
- **Legacy:** `{nombre}--{comunidad}-{centro}.pdf` → migrar al patron de la tabla.

**Relacion carpeta ↔ documento**

| Carpeta | Prefijo de enunciado |
|---------|----------------------|
| `madridiescalderonbarcaquinielas` | `madrid-iescalderonbarca-` |
| `madridiesrosachacelobjetos` | `madrid-iesrosachacel-` |
| `madridiesarquitectoventurarodriguezmetodos` | `madrid-iesarquitectoventurarodriguez-` |
| `sevillaiesvelazquezbarberomultihilo` | `sevilla-iesvelazquez-` |
| `alicanteuavisorimagenesl04` | `alicante-ua-` |
| `ejemplointernocondicionales` | `interno-ejemplo-` |

**Ejemplos canonicos**

```
madrid-iescalderonbarca-quinielas-i.pdf
madrid-iescalderonbarca-ejercicios-funciones.pdf
madrid-iesrosachacel-practica-libros.pdf
madrid-iesrosachacel-condicionales-ejercicios.docx
sevilla-iesvelazquez-barbero-dormilon.pdf
interno-ejemplo-enunciado.md
```

**En JavaDoc** citar el nombre canonico:

```java
 * Enunciado: {@code madrid-iesrosachacel-practica-libros.pdf} (carpeta de la practica).
```

**Patron legacy (deprecated):** `{nombre}--{comunidad}-{centro}.pdf` (p. ej. `quiniela-i--madrid-iescalderonbarca.pdf`).  
Aun presente en parte del repo; al tocar una practica, renombrar al patron nuevo y actualizar el JavaDoc.

**Material interno del repo** (plantillas `ejemplointerno…`): `interno-ejemplo-enunciado.md`.

### UT9 (programacion funcional)

Ruta: `src/ev3/ut9_programacionfuncional/pf/` con subtemas `u01lambda`, `u02streams`, `u03optional`, `u04principios`, `u05repaso` (pendiente renombrar a `u05examenes`). La carpeta `pf/teoria/` existe pero esta vacia.

Practicas TPP EPIG: `…/u01lambda/practicas/valencianaepigtppsesion1/` … `…/u05repaso/practicas/valencianaepigtppsesion5/`. PDFs del modulo (colocar en `pf/u05repaso/teoria/universidad/`): preferir kebab canonico al archivar; diapos en `pf/teoria/madrid-iesarquitectoventurarodriguez-functional-prog-teoria.pdf`.

## JavaDoc (pie de clase)

Cuerpo en **texto plano** (sin `<p>`, `<b>`, `<br>`, `<ul>`). En ejercicios: `OBJETIVO:` / `SOLUCIÓN:`. Se permiten `{@code}` y `{@link}`. Detalle: `.cursor/rules/ejercicios-javadoc.mdc`.

Al final del bloque JavaDoc de cada clase, convencion habitual:

```
 * @author Agustin. A. Marquez. Pina
 * @since dd/MM/yyyy
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
```

El contenido didactico va antes de estas etiquetas; el resto en comentarios de linea o multilinea.

### JavaDoc en practicas (estilo)

En cada clase principal de una practica, documentar con **objetivo pedagogico**, no con comandos de compilacion:

- Enunciado en la misma carpeta con nombre `{comunidad}-{centro}-{nombre-practica}.pdf` (ver convencion arriba).
- **Objetivo** de la practica o de la parte.
- Lista de requisitos: «Para ello, el programa debe…».
- **Utiliza** tecnologias (XAMPP, JDBC, hilos, etc.).
- Pie `@author` / `@since` / enlaces al final.

## Indice por evaluacion

### EV1 - Fundamentos (RA1, RA2, RA3)

| UT | Subtemas | Contenido |
|----|----------|-----------|
| `ev1/ut1_fundamentosjava` | `u01entornojvmjdk`, `u02tiposvariablesconversion`, `u03comentariosestilo` | JVM/JDK, sintaxis, tipos, casteo, comentarios |
| `ev1/ut2_controlflujometodos` | `u01operadoresybasicos`, `u02condicionales`, `u03bucles`, `u04metodos`, `u05repaso`, `u06depuracionaserciones` | Operadores, condicionales, bucles, metodos, depuracion |
| `ev1/ut3_stringsyenvolventes` | *(estructura plana)* `teoria/`, `ejercicios/`, `practicas/` | String + envolventes (`U01_` inmutabilidad, `U02_` metodos, `U03_` StringBuilder, `U04_` envolventes, `U05_` equals, `U06_` repaso; ejercicios E01–E50 en pares P/R: E01–10 inmutabilidad, E11–20 metodos, E21–30 StringBuilder, E31–40 envolventes, E41–50 equals) |

### EV2 - POO y colecciones (RA4, RA5, RA6)

| UT | Subtemas | Contenido |
|----|----------|-----------|
| `ev2/ut4_colecciones` | `u01arrays`, `u02arraylistymapas`, `u03avanzadodatos`, `u04repaso` (legacy) | Arrays (`U06_ArrayBurbuja`, practicas `internotresenraya`, `internobatallanaval`); ArrayList/mapas (`internocazatesoros`, `internopescalo`) |
| `ev2/ut5_pooexcepcionesio` | `u01poobasica`, `u02excepciones`, `u03ficherosio`, `u04guieventosbasico`, `u05repaso` (legacy) | POO basica (`U07` demo juego, `U09` repaso Moto, `internoconcesionario`); excepciones (`U01`–`U05`, ejercicios 1–11 + E12–E14, `ejemplointernoexcepciones`); ficheros; Swing; en `u05repaso/practicas/`: `pruebaslibres*` y banco IES Cañaveral (`madridiescanaveralconvocatoria2022`, IFCS03 / libres) |

Chuletario de estudio (PDF propio, A4): [`chuletarios/madrid-agustinmarquezdev-java-ev2-chuletario.pdf`](chuletarios/madrid-agustinmarquezdev-java-ev2-chuletario.pdf). En la ficha: `/clases/java/madrid-agustinmarquezdev-java-ev2-chuletario.pdf`. Se regenera desde `frontend/` con `npm run pdf:chuletario -- ev2` (copia también a `frontend/public/clases/java/`).

### EV3 - Avanzado y persistencia (RA7, RA8, RA9)

| UT | Subtemas | Contenido |
|----|----------|-----------|
| `ev3/ut6_pooavanzadaestructuras` | `u01herencia`, `u02polimorfismo`, `u03abstraccion`, `u04interfaces`, `u05coleccionesestructuras`, `u06concurrenciamultihilo`, `u07repaso`, `u08examenes` | Herencia (`teoria/U01_Extends`…`U06_Repaso`, Animal/Perro/Gato); polimorfismo (Figura|Vehiculo|Cuenta|Empleado); abstraccion (sin `practicas/` por ahora); interfaces; colecciones; concurrencia; examenes de centro en `u08examenes` |
| `ev3/ut7_persistenciajdbcapi` | `u01jdbc`, `u02basesdatos`, `u03pooavanzado`, `u04bdoo`, `u05repaso` (legacy) | JDBC, BDD, Hibernate |
| `ev3/ut8_frameworksspring` | `u01spring`, `u02repaso` | **Reservado** — placeholder sin codigo Spring implementado |
| `ev3/ut9_programacionfuncional/pf` | `u01lambda`, `u02streams`, `u03optional`, `u04principios`, `u05repaso` (legacy) | Lambda, Stream API, Optional, principios PF, TPP EPIG |

**Deuda (espejos Python/Cpp):** scripts y `materialPython.ts` / `materialCpp.ts` aun citan rutas viejas de UT6 (`u01herenciapolimorfismo`, `u02coleccionesestructuras`, `u04repaso`). Actualizar cuando se toque esa familia; no bloquea el material Java.

### Simulacros `EXN` (nomenclatura por RA del alumno)

Sufijo del examen = RA que entran (mapa catalan del centro: RA2 programas sencillos; RA4 clases; RA6 arrays).

| Examen | RA | Ejercicios |
|--------|-----|------------|
| `ev1/EX1/E01_ExamenRA2` | RA2 (1.ª eval) | `E01_TicketIVA`, `E02_Centinela`, `E03_MenuApp` |
| `ev1/EX1/E02_ExamenRA2` | RA2 (1.ª eval) | `E01_ConversorTemperatura`, `E02_CajeroAparcamiento`, `E03_EntrenamientoNumerico` |
| `ev1/EX1/E03_ExamenRA2` | RA2 (1.ª eval) | `E01_ConversorMonedas`, `E02_TerminadosEn3`, `E03_AprenderASumar` |
| `ev1/EX1/E04_ExamenRA2` | RA2 (1.ª eval) | `E01_FacturaDescuento`, `E02_RegistroEdades`, `E03_MenuCajero` |
| `ev1/EX1/E05_ExamenRA2` | RA2 (1.ª eval) | `E01_CalculadoraIMC`, `E02_MultiplosEnRango`, `E03_AdivinaNumero` |
| `ev1/EX1/E06_ExamenRA2` | RA2 (1.ª eval) | `E01_NominaSimple`, `E02_SumaHastaLimite`, `E03_MenuEstadisticas` |
| `ev1/EX1/E07_ExamenRA2` | RA2 (1.ª eval) | `E01_FacturaLuz`, `E02_ContadorPasos`, `E03_SimplificarFracciones`, `E04_DiaDelAno` (2 h / 10 pts; permite metodos) |
| `ev1/EX1/E08_ExamenRA2` | RA2 (1.ª eval) | `E01_TarifaAparcamiento`, `E02_RegistroTemperaturas`, `E03_PrimosGemelos`, `E04_CajeroAutomatico` |
| `ev1/EX1/E09_ExamenRA2` | RA2 (1.ª eval, apuntesdam Modelo A) | `E01_IndiceMasaCorporal`, `E02_TicketCompra`, `E03_NumerosCapicua`, `E04_MaquinaExpendedora` |
| `ev1/EX1/E10_ExamenRA2` | RA2 (1.ª eval, Galicia CIFP Adolfo Ucha · U2 torneo) | `E01_PremioPartida`, `E02_RondasTorneo`, `E03_MaximoAnotador`, `E04_ActaPartido` |
| `ev2/EX2/E01_ExamenRA246` | RA2 + RA4 + RA6 (2.ª eval) | `E01_ButacasCine`, `E02_CifradoCesar`, `E03_InventarioTienda`, `E04_SociosGimnasio` |
| `ev2/EX2/E02_ExamenRA246` | RA2 + RA4 + RA6 (2.ª eval) | `E01_NotasGrupo`, `E02_ContrasenaSegura`, `E03_CuentaBanco`, `E04_NominasEmpresa` |
| `ev2/EX2/E03_Examen` | 2.ª eval (Modelo C adaptado: ArrayList + excepciones) | `E01_ParkingPlazas`, `E02_PalabraFrecuente`, `E03_BibliotecaLibros`, `E04_VehiculosPeaje` |
| `ev2/EX2/E04_ExamenRA246` | RA2 + RA4 + RA6 (2.ª eval) | `E01_TemperaturasSala`, `E02_ValidadorClave`, `E03_CarritoCompra`, `E04_EntradasMuseo` |
| `ev2/EX2/E05_ExamenRA246` | 2.ª eval · Galicia (String / Builder) | `E01_ContarVocales`, `E02_LimpiarBuilder`, `E03_CodigoProducto`, `E04_ResumenCodigo` |
| `ev2/EX2/E06_ExamenRA246` | 2.ª eval · Galicia (clases) | `E01_Producto`, `E02_PrecioValido`, `E03_PedidoUrgente`, `E04_ActaAlmacen` |
| `ev2/EX2/E07_ExamenRA246` | 2.ª eval · Galicia (referencias) | `E01_AliasContador`, `E02_IgualdadFicha`, `E03_CopiaEquipo`, `E04_MaximoEquipo` |
| `ev2/EX2/E08_ExamenRA246` | 2.ª eval · Galicia (Random / static) | `E01_DadoControlado`, `E02_ContadorSerie`, `E03_PlazaGaraje`, `E04_SimulacionCorta` |
| `ev3/EX3/E01_ExamenRA3ev` | 3.ª eval (apuntesdam A) | `E01_TarifasAparcamiento`, `E02_LecturasContador`, `E03_InscripcionesCampus`, `E04_AlmacenJdbc` |
| `ev3/EX3/E02_ExamenRA3ev` | 3.ª eval (apuntesdam B) | `E01_ClasificacionLiga`, `E02_EstacionMeteorologica`, `E03_ColaImpresion`, `E04_TransferenciasBanco` |

Indice de enlaces: `ev1/EX1/FUENTES.md`, `ev2/EX2/FUENTES.md`, `ev3/EX3/FUENTES.md`. Fuentes autorizadas (titular + apuntesdam) pueden guardar enunciado completo con atribucion; E04–E06 de EX1 son originales del repo.
## Requisitos y ejecucion

- **JDK 8+** — mayoria de ejercicios de consola
- **IntelliJ IDEA** — abrir `java/` con `src/` como Sources Root; compilar/ejecutar cada clase con `main`
- **Sin Maven/Gradle** en este modulo (proyecto Java plano)
- **XAMPP/MySQL + Connector/J** — practicas JDBC (`ev3/ut7_persistenciajdbcapi/u01jdbc`)
- **Hibernate** — practica biblioteca examen 3EV (`examen3evbibliotecacomunidadjdbchibernate`)
- **Swing** — GUI basica en `ev2/ut5_pooexcepcionesio/u04guieventosbasico`
- **JavaFX** — modulo [`javafx/`](../javafx/README.md) (JDK 21, Gradle); no compilar desde `java/`
- **Proyectos Maven de referencia del centro** — en `javafx/src/ignorar/referencia-centros/`

## Estilo de codigo de aula

Detalle normativo: `.cursor/rules/estilo-codigo-aula.mdc`. Skill de agente: `.cursor/skills/material-java-aula/` (en la raiz del monorepo).

**Format Document** = Eclipse JDT (Red Hat) con perfil `aula-java` (`eclipse-java-formatter.xml`). Aula = nombres/`Scanner`/vars al inicio; no pelear el formato a mano contra el formateador.

- `Scanner teclado = new Scanner(System.in);` — nunca otro nombre; **no** `close`.
- Variables descriptivas en camelCase; **prohibido** `i`, `j`, `k` (usar `indice`, `contador`, …).
- Todas las variables locales al **inicio** del metodo (bajo la firma).
- Sin banners `¡INICIO/FIN DEL PROGRAMA!`; si hace falta aire, un `println` con `\n`.
- JavaDoc sin HTML de adorno; sitio en pie: `https://agustinmarquez.dev`.
- Teoria: `U{NN}_{Nombre}` sin sufijo `Intro`. Ejercicios: pares `E{NN}_…_Pendiente` / `_Resuelto`.
- Pendientes de `u01entornojvmjdk`: solo package + JavaDoc (sin class/main).

## Nomenclatura

- Packages segun ruta; clases en PascalCase; metodos/variables en camelCase
- **Carpeta de practica:** `{comunidad}{centro}{nombrepractica}` (sin guiones), p. ej. `madridiesrosachacelarrays`
- **Enunciado de practica:** `{comunidad}-{centro}-{nombre-practica}.{ext}` (ver seccion *Enunciados de practicas*)
- **Clases de practica:** `{NombrePractica}_SIN_RESOLVER` / `{NombrePractica}_RESUELTO` en la raiz de la carpeta del proyecto
- **Ejercicios:** preferir `E{NN}_{Nombre}_Pendiente` / `_Resuelto`; legacy `Ejercicio{NN}_…_SIN_RESOLVER` / `_RESUELTO`

## Contacto

agu1406@outlook.es - [GitHub](https://github.com/Agu1406/ClasesParticulares) - [agustinmarquez.dev](https://www.agustinmarquez.dev)
