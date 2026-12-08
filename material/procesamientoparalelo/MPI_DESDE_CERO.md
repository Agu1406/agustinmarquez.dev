# MPI desde cero (arranque 10–15 min)

Si sabes C pero **no** has tocado MPI, lee esto y luego sigue la guía completa: **[`TEORIA.md`](TEORIA.md)** (cero → examen UNED, con enlaces a cada demo).

## La idea en una frase

MPI no es un lenguaje. Es una **biblioteca** (`#include <mpi.h>`) para que **varios procesos** (varias copias de tu programa) **se envíen datos** (mensajes).

## Analogía que funciona en clase

Imagina que abres el **mismo** `.c` en **4 terminales a la vez**. Cada terminal es un **proceso**. No comparten variables: si en uno pones `x = 5`, los otros **no** lo ven. Para pasar el `5` hace falta un **mensaje** (`MPI_Send` / `MPI_Recv`), como un WhatsApp entre programas.

`mpirun -np 4 ./prog` = “abre 4 terminales con ese programa”.

## Palabras que salen todo el rato

| Palabra | Qué significa (junior) |
|---------|-------------------------|
| **Proceso** | Una ejecución del programa (una “terminal”) |
| **Rank / rango / `idProc`** | El número de esa ejecución: 0, 1, 2… |
| **Size** | Cuántos procesos hay en el grupo |
| **Comunicador** | El “grupo de chat” (`MPI_COMM_WORLD` = todos los que arrancó `mpirun`) |
| **Tag** | Etiqueta del mensaje (un `int`) para no mezclar conversaciones |
| **Estático** | Proceso que nace con `mpirun -np N` |
| **Dinámico / hijo** | Proceso creado **después** con `MPI_Comm_spawn` |
| **Punto a punto** | Un proceso envía a **uno** concreto (`Send`/`Recv`) |
| **Colectiva** | Participan **todos** del grupo (`Bcast`, `Reduce`…) |
| **Intercommunicador** | “Chat” entre **dos grupos** (padres ↔ hijos) |

## Pieza mínima

```c
MPI_Init(&argc, &argv);
MPI_Comm_rank(MPI_COMM_WORLD, &id);
MPI_Comm_size(MPI_COMM_WORLD, &n);
MPI_Send(...);   /* o colectiva / spawn más adelante */
MPI_Finalize();
```

```bash
mpicc -Wall -o prog prog.c
mpirun -np 4 ./prog
```

## El truco del examen (spawn)

`MPI_Comm_get_parent()`: si es `MPI_COMM_NULL` → soy **padre/estático**; si no → soy **hijo**. Un solo `.c`, dos papeles. Detalle y demos: [`TEORIA.md`](TEORIA.md) caps. 5–6.

## Primeras demos

1. [`U01_HolaMpi.c`](src/ut1_introduccionmpi/u01entorno/teoria/U01_HolaMpi.c)
2. Rank/size → Send/Recv → anillo → spawn → colectivas → UT5 → Iprobe → UT6

Orden y checklist de examen: **[`TEORIA.md`](TEORIA.md)**.
