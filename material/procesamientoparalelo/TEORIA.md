# Teoría MPI — de cero a nivel examen UNED

Guía progresiva para clase y estudio (asignatura **Procesamiento Paralelo**, UNED 71023051).  
Arranque rápido (15 min): [`MPI_DESDE_CERO.md`](MPI_DESDE_CERO.md).  
Demos proyectables: carpetas `teoria/` bajo `src/ut1`…`ut5`.  
Práctica y exámenes: [`src/ut6_examenes/`](src/ut6_examenes/). PDFs del centro: [`madrid/uned/`](madrid/uned/).

**Foco:** MPI en C. PVM / arquitecturas de la guía docente se mencionan; no se machacan aquí.

---

## Cap. 1 — Cero: qué es MPI

MPI no es un lenguaje. Es una **biblioteca** (`#include <mpi.h>`) para que **varios procesos** (varias copias del mismo programa) **se envíen mensajes**.

Analogía: abres el mismo `.c` en 4 terminales. No comparten variables. `mpirun -np 4 ./prog` = esas 4 terminales.

```bash
mpicc -Wall -o prog prog.c
mpirun -np 4 ./prog
```

`gcc` solo no enlaza MPI. En Windows a menudo no hay `mpicc`; en la **VM UNED** sí.

| Demo | Idea |
|------|------|
| [`U01_HolaMpi.c`](src/ut1_introduccionmpi/u01entorno/teoria/U01_HolaMpi.c) | Init / Finalize; main corre N veces |
| [`U02_CompilarYLanzar.c`](src/ut1_introduccionmpi/u01entorno/teoria/U02_CompilarYLanzar.c) | `-np` = procesos estáticos |

---

## Cap. 2 — Rank, size y maestro

- **Rank / `idProc`:** dorsal 0 … size−1 en un comunicador.
- **Size:** cuántos hay en ese comunicador.
- **`MPI_COMM_WORLD`:** todos los arrancados con `mpirun`.
- El 0 no es mágico: tú decides `if (idProc == 0)`.

| Demo | Idea |
|------|------|
| [`U01_RankYSize.c`](src/ut1_introduccionmpi/u02procesosrangos/teoria/U01_RankYSize.c) | Quién soy / cuántos somos |
| [`U02_SoloElCeroHabla.c`](src/ut1_introduccionmpi/u02procesosrangos/teoria/U02_SoloElCeroHabla.c) | Maestro vs esclavos |

---

## Cap. 3 — Punto a punto, tags, deadlock, anillo

`MPI_Send` / `MPI_Recv`: WhatsApp entre dos ranks. **Tag** = asunto. Misma memoria **no** se comparte: Send copia el valor.

**Deadlock:** los dos hacen `Recv` primero y nadie hace `Send` → colgados. Orden típico: uno envía, el otro recibe (o anillo bien diseñado).

Anillo ascendente: 0→1→…→N−1→0. Vecinos con `% size`.

| Demo | Idea |
|------|------|
| [`U01_SendRecvBasico.c`](src/ut2_puntopunto/u01sendrecv/teoria/U01_SendRecvBasico.c) | 0 envía 42 al 1 |
| [`U02_PingPong.c`](src/ut2_puntopunto/u01sendrecv/teoria/U02_PingPong.c) | Ida y vuelta, dos tags |
| [`U01_AnilloAscendente.c`](src/ut2_puntopunto/u02anillo/teoria/U01_AnilloAscendente.c) | Token en círculo |
| [`U02_AnilloDescendente.c`](src/ut2_puntopunto/u02anillo/teoria/U02_AnilloDescendente.c) | N−1 → … → 0 (estilo examen) |

Sirve para: examen anillo, práctica ej1.

---

## Cap. 4 — Colectivas

**Todos** del comunicador deben llamar. Si uno no llama, el resto puede colgarse.

| API | Idea junior |
|-----|-------------|
| `Bcast` | Megáfono: root reparte el **mismo** valor |
| `Scatter` | Root reparte **trozos** distintos |
| `Gather` | Root **recoge** un trozo de cada uno |
| `Reduce` | Root obtiene suma/máx/… de aportaciones |
| `Allreduce` | Como Reduce, pero **todos** reciben el total |
| `Barrier` | “Nadie sigue hasta que lleguen todos” |

| Demo | Idea |
|------|------|
| [`U01_Bcast.c`](src/ut3_colectivas/u01bcastscattergatherreduce/teoria/U01_Bcast.c) | Todos acaban con 99 |
| [`U02_ScatterGather.c`](src/ut3_colectivas/u01bcastscattergatherreduce/teoria/U02_ScatterGather.c) | Repartir y juntar |
| [`U03_Reduce.c`](src/ut3_colectivas/u01bcastscattergatherreduce/teoria/U03_Reduce.c) | Suma en el root |
| [`U04_Allreduce.c`](src/ut3_colectivas/u01bcastscattergatherreduce/teoria/U04_Allreduce.c) | Todos ven la suma |
| [`U05_Barrier.c`](src/ut3_colectivas/u01bcastscattergatherreduce/teoria/U05_Barrier.c) | Sincronizar impresión |

---

## Cap. 5 — Spawn, get_parent, intercomm

1. `mpirun -np N` → N **estáticos** (padres).
2. `MPI_Comm_spawn` → nacen **hijos** (dinámicos).
3. `MPI_Comm_get_parent()`: `MPI_COMM_NULL` → soy padre; si no → soy hijo.
4. Un solo `.c`, dos papeles (`if/else`). El **intercommunicador** es el chat padres ↔ hijos.

| Demo | Idea |
|------|------|
| [`U01_SpawnUnHijo.c`](src/ut4_procesosdinamicos/u01spawnparent/teoria/U01_SpawnUnHijo.c) | 1 padre, varios hijos, P2P por intercomm |
| [`U02_DosEstaticosUnHijoCadaUno.c`](src/ut4_procesosdinamicos/u01spawnparent/teoria/U02_DosEstaticosUnHijoCadaUno.c) | Cada estático spawnea con `COMM_SELF` |

Casi todos los exámenes UNED giran alrededor de esto.

---

## Cap. 6 — Merge, grupos, Intercomm_create, Comm_split

- **Merge:** intercomm → un **intracomm** (una sola sala) para usar Reduce/Scatter “normales”.
- **Group_incl + Intercomm_create:** hablar solo con un subconjunto (p. ej. hijos pares).
- **Comm_split:** partir un intracomm por “color” (subgrupos que trabajan aparte).

| Demo | Idea |
|------|------|
| [`U01_IntercommMerge.c`](src/ut5_intercomunicadores/u01gruposremotos/teoria/U01_IntercommMerge.c) | Merge + Reduce |
| [`U02_GrupoYCreate.c`](src/ut5_intercomunicadores/u01gruposremotos/teoria/U02_GrupoYCreate.c) | Intercomm solo con pares |
| [`U03_CommSplit.c`](src/ut5_intercomunicadores/u01gruposremotos/teoria/U03_CommSplit.c) | Colores / subcomunicadores |

Puente a práctica ej3 (intercomms).

---

## Cap. 7 — Sondeo: Iprobe, ANY_SOURCE, status

Cuando el maestro no sabe **quién** enviará primero (cola de hijos):

- `MPI_ANY_SOURCE` en Recv / Iprobe: “el que sea”.
- `status.MPI_SOURCE` / `MPI_TAG`: de quién vino y con qué tag.
- `MPI_Iprobe`: ¿hay mensaje? **sin** quedarte colgado (`flag`).

| Demo | Idea |
|------|------|
| [`U03_AnySourceYStatus.c`](src/ut2_puntopunto/u01sendrecv/teoria/U03_AnySourceYStatus.c) | Recibir del que sea; leer status |
| [`U04_IprobeNoBloqueante.c`](src/ut2_puntopunto/u01sendrecv/teoria/U04_IprobeNoBloqueante.c) | Bucle de sondeo (estilo práctica ej2) |

Puente a práctica ej2 (factoriales).

---

## Cap. 8 — Checklist examen y errores típicos

Antes de entregar / de la presencial:

- [ ] `Init` al principio, `Finalize` al final; nadie se queda en un `Recv` eterno.
- [ ] Spawn: `get_parent` decide el papel; ranks de padre e hijo **no** son el mismo “0”.
- [ ] Colectivas: **todos** del communicador participan.
- [ ] Anillo: fórmulas de vecinos con `%`; quién arranca el token.
- [ ] Intercomm vs intracomm: tras merge, ranks nuevos.
- [ ] Si hace falta “el que responda primero”: Iprobe / ANY_SOURCE + status.

Errores típicos:

- Creer que una variable se “comparte” entre procesos.
- Deadlock (Recv cruzados sin Send).
- Olvidar un proceso en una colectiva.
- Confundir rank local (hijos) con rank en intercomm / intracomm.
- Usar `COMM_WORLD` de hijos cuando el mensaje iba por `parent`.

Orden de estudio recomendado: **UT1 → UT2 → UT4 → UT3 → UT5 → Cap. 7 → UT6**.

Luego: [`src/ut6_examenes/`](src/ut6_examenes/) (examenes + practicas).

---

## Mini glosario de funciones

| Función | Para qué |
|---------|----------|
| `MPI_Init` / `Finalize` | Encender / apagar |
| `MPI_Comm_rank` / `size` | Quién soy / cuántos |
| `MPI_Send` / `Recv` | P2P |
| `MPI_Bcast` / `Scatter` / `Gather` | Repartir / recoger |
| `MPI_Reduce` / `Allreduce` | Combinar (root / todos) |
| `MPI_Barrier` | Sincronizar |
| `MPI_Comm_spawn` / `get_parent` | Hijos dinámicos |
| `MPI_Intercomm_merge` | Padres+hijos → intracomm |
| `MPI_Group_incl` / `Intercomm_create` | Subconjunto remoto |
| `MPI_Comm_split` | Partir por color |
| `MPI_Iprobe` / `ANY_SOURCE` | Sondeo / origen desconocido |

Cuando en clase digas “no entiendo esta línea”, volved a la demo enlazada y a esta tabla.
