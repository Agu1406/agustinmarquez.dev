/*
U03 — MPI_Reduce (combinar un valor de cada proceso en el root).

=============================================================================
MODELO MENTAL (caja común):
  - Cada proceso aporta un número (local).
  - Reduce aplica una operación (SUM, MAX, MIN, …) y deja el resultado
    en el root (aquí el 0).
  - NO es "todos reciben el total" (eso sería Allreduce). Aquí solo el
    root tiene `total` fiable tras la llamada.
=============================================================================

OBJETIVO:
  - local = idProc + 1 → con -np 4: 1+2+3+4 = 10 en el root.
  - Ver MPI_SUM como operación típica de examen / práctica.

Parámetros:
  MPI_Reduce(sendbuf, recvbuf, count, datatype, op, root, comm);
    sendbuf = lo que aporta ESTE proceso (&local)
    recvbuf = solo importa en el root (&total); en los demás puede ser NULL
              en APIs modernas, pero aquí pasamos &total en todos (válido)
    op      = MPI_SUM, MPI_MAX, MPI_MIN, MPI_PROD, …

Compilar:  mpicc -Wall -o U03_Reduce U03_Reduce.c
Ejecutar:  mpirun -np 4 ./U03_Reduce

Guía humana: material/procesamientoparalelo/MPI_DESDE_CERO.md

Autor: Agustin. A. Marquez. Pina
Contacto: agu1406@outlook.es
Sitio: https://agustinmarquez.dev
Repositorio GitHub: https://github.com/Agu1406/ClasesParticulares
*/

#include <mpi.h>
#include <stdio.h>

int main(int argc, char *argv[]) {
    int idProc;
    int local;
    int total = 0;

    MPI_Init(&argc, &argv);
    MPI_Comm_rank(MPI_COMM_WORLD, &idProc);

    /*
    =========================================================================
    PRIMERA PARTE — Cada proceso elige su aportación
    =========================================================================
    rank 0 → 1, rank 1 → 2, rank 2 → 3, ...
    */
    local = idProc + 1;
    printf("Proceso %d aporta local=%d\n", idProc, local);

    /*
    =========================================================================
    SEGUNDA PARTE — Reduce: TODOS llaman; el total queda en root=0
    =========================================================================
    */
    MPI_Reduce(&local, &total, 1, MPI_INT, MPI_SUM, 0, MPI_COMM_WORLD);

    if (idProc == 0) {
        printf("Suma de (idProc+1) = %d\n", total);
    }

    MPI_Finalize();
    return 0;
}
