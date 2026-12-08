# Procesamiento Paralelo (UNED) — MPI en C

Ubicación en este monorepo: **`material/procesamientoparalelo/`** (agustinmarquez.dev). El remoto [ClasesParticulares](https://github.com/Agu1406/ClasesParticulares) queda como archivo histórico.

Temario propio para dar clase (mismo estilo que el módulo `c/` del remoto histórico: teoría proyectable, ejercicios `_Pendiente` / `_Resuelto`, prácticas de centro).

**Asignatura:** Procesamiento Paralelo · código **71023051** · Grado en Ingeniería en Tecnologías de la Información (UNED).

**Foco de clase:** **MPI en C** (lo que cae en la prueba presencial). PVM/arquitecturas solo se mencionan; no se machacan aquí.

Material oficial del centro: [`madrid/uned/`](madrid/uned/) (guía, práctica 2026-27, exámenes sep 2025/2026).

## Si es vuestra primera vez con MPI (profesor o alumno)

1. Leed **[`MPI_DESDE_CERO.md`](MPI_DESDE_CERO.md)** (10–15 min): analogía y vocabulario.
2. Seguíd **[`TEORIA.md`](TEORIA.md)** (cero → examen UNED, caps. 1–8 con enlace a cada demo).
3. Empezad por UT1 y UT2 con comentarios “junior” en los `.c`.
4. Spawn (UT4) **después** de Send/Recv; si no, confunde.
5. Ejecutar: idealmente en la **VM UNED**. En Windows a menudo no hay `mpicc` instalado.

## Requisitos

- Compilador MPI: `mpicc` + `mpirun` (máquina VirtualBox del curso UNED, o Open MPI / MPICH en local)
- Editor: Cursor / VS Code / lo que haya en la VM

```bash
mpicc -Wall -o prog prog.c
mpirun -np 4 ./prog
```

En Windows (MS-MPI) a veces es `mpiexec -n 4 prog.exe`. En la VM UNED suele bastar `mpirun`.

## VS Code / Cursor: ¿hace falta instalar extensiones?

**No. No necesitas ninguna extensión de MPI.**

| Qué quieres | Qué hace falta |
|-------------|----------------|
| Leer / editar los `.c` | Nada (opcional: extensión **C/C++** de Microsoft solo por colores; no es obligatoria) |
| Compilar y ejecutar | `mpicc` + `mpirun` en la **terminal** (VM UNED). El botón ▶ / Code Runner **no** sustituye a `mpirun -np N` |
| Que “funcione en Windows sin VM” | Instalar un MPI (MS-MPI u Open MPI). **Ninguna extensión** lo instala por ti |

Sin `mpicc` en el PATH, ninguna extensión de VS Code arregla la ejecución.

## Cómo dar clase (~90–120 min)

Abre la carpeta **`material/procesamientoparalelo/`** como workspace.

| Minuto | Qué hacer | Dónde |
|--------|-----------|--------|
| 0–15 | Proyectar Hola MPI + rank/size. Compilar y `mpirun -np 4`. | `src/ut1_…/u01entorno` y `u02procesosrangos` |
| 15–35 | Send/Recv + anillo; si sobra, ANY_SOURCE / Iprobe. | `src/ut2_…/u01sendrecv` + `u02anillo` |
| 35–55 | **Spawn** (el que más se atasca): padre/hijo, `get_parent`. | `src/ut4_…/u01spawnparent` |
| 55–70 | Colectivas: Bcast / Scatter / Gather / Reduce / Allreduce / Barrier. | `src/ut3_…/u01bcastscattergatherreduce` |
| 70–85 | Merge, grupos, Comm_split (puente ej3). | `src/ut5_…/u01gruposremotos` |
| 85–100 | Exámenes sep 2025/2026: `_Resuelto`. | `src/ut6_examenes/examenes/` |
| Si sobra | Práctica ej1 o ej2 (Iprobe). | `src/ut6_examenes/practicas/` |

Orden pedagógico: **UT1 → UT2 → UT4 → UT3 → UT5 → sondeo (UT2 U03/U04) → UT6**. Detalle: [`TEORIA.md`](TEORIA.md).

## Estructura

```text
procesamientoparalelo/
├── README.md
├── MPI_DESDE_CERO.md            ← arranque 15 min
├── TEORIA.md                    ← cero → examen (caps. + demos)
├── madrid/uned/                 ← PDF oficiales (guía, práctica, exámenes)
└── src/
    ├── ut1_introduccionmpi/
    ├── ut2_puntopunto/
    ├── ut3_colectivas/
    ├── ut4_procesosdinamicos/
    ├── ut5_intercomunicadores/
    └── ut6_examenes/
        ├── examenes/    ← por convocatoria
        └── practicas/   ← un directorio por ejercicio (ej1…ej4)
```

Cada subtema UT1–UT5: `teoria/` (`U01_…c`), `ejercicios/pendientes/` y `ejercicios/resueltos/`. Índice UT6: [`src/ut6_examenes/README.md`](src/ut6_examenes/README.md).

## Estilo de comentarios en `teoria/`

La teoría se proyecta en clase: **comentarios junior** en el propio `.c` (modelo mental, OBJETIVO, parámetros, fases, deadlock si aplica). Vocabulario y ruta completa: [`MPI_DESDE_CERO.md`](MPI_DESDE_CERO.md) + [`TEORIA.md`](TEORIA.md). Plantilla: `U01_HolaMpi`, `U01_SendRecvBasico`, `U01_SpawnUnHijo`.

## Mapa rápido de UTs

| UT | Tema | Sirve para |
|----|------|------------|
| UT1 | Init, Finalize, rank, size | Arranque |
| UT2 | Send/Recv, tags, anillo, **ANY_SOURCE**, **Iprobe** | Examen anillo, práctica ej1/ej2 |
| UT3 | Bcast, Scatter, Gather, Reduce, **Allreduce**, **Barrier** | Colectivas de examen |
| UT4 | `MPI_Comm_spawn`, `get_parent` | Casi todos los problemas de examen |
| UT5 | Merge, grupos, Intercomm_create, **Comm_split** | Examen 2026 P2, práctica ej3 |
| UT6 | `examenes/` + `practicas/` | Machacar prueba presencial |

## Autor

Agustin. A. Marquez. Pina · https://github.com/Agu1406/ClasesParticulares
