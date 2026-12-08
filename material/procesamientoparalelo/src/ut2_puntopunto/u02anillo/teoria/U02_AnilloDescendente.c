/*
U02 — Anillo descendente (rangos decrecientes).

=============================================================================
MODELO MENTAL:
  - Orden N-1 → N-2 → … → 0 (como examen sep 2026 P1).
  - El de MAYOR rango arranca (size-1).
  - "Siguiente" en sentido descendente = (idProc - 1 + size) % size
  - "Anterior" (de quién recibo) = (idProc + 1) % size
  - En este ejemplo corto el mayor NO espera vuelta; el 0 solo recibe y para.
=============================================================================

OBJETIVO:
  - Invertir el sentido del anillo respecto a U01.
  - Cuidado en examen: si el anillo es solo entre HIJOS, el módulo usa
    el size del grupo de hijos, no el de los padres.

Compilar:  mpicc -Wall -o U02_AnilloDescendente U02_AnilloDescendente.c
Ejecutar:  mpirun -np 4 ./U02_AnilloDescendente

Guía humana: material/procesamientoparalelo/MPI_DESDE_CERO.md

Autor: Agustin. A. Marquez. Pina
Contacto: agu1406@outlook.es
Sitio: https://agustinmarquez.dev
Repositorio GitHub: https://github.com/Agu1406/ClasesParticulares
*/

#include <mpi.h>
#include <stdio.h>

#define Tag1 1

int main(int argc, char *argv[]) {
    int idProc;
    int size;
    int token;
    int siguiente; /* rango menor (descendente) */
    int anterior;  /* rango mayor (de quién viene el token) */
    MPI_Status status;

    MPI_Init(&argc, &argv);
    MPI_Comm_rank(MPI_COMM_WORLD, &idProc);
    MPI_Comm_size(MPI_COMM_WORLD, &size);

    siguiente = (idProc - 1 + size) % size;
    anterior = (idProc + 1) % size;

    if (idProc == size - 1) {
        token = 0;
        printf("%d (mayor) inicia token=%d -> %d\n", idProc, token, siguiente);
        MPI_Send(&token, 1, MPI_INT, siguiente, Tag1, MPI_COMM_WORLD);
        /* No espera vuelta en este ejemplo corto */
    } else {
        MPI_Recv(&token, 1, MPI_INT, anterior, Tag1, MPI_COMM_WORLD, &status);
        token++;
        printf("%d token=%d", idProc, token);
        if (idProc > 0) {
            printf(" -> %d\n", siguiente);
            MPI_Send(&token, 1, MPI_INT, siguiente, Tag1, MPI_COMM_WORLD);
        } else {
            printf(" (menor rango, fin)\n");
        }
    }

    MPI_Finalize();
    return 0;
}
