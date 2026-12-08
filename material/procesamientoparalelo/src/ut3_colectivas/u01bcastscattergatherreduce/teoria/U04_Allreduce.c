/*
U04 — MPI_Allreduce (el total lo reciben TODOS).

=============================================================================
MODELO MENTAL:
  - Reduce: solo el root se queda con la suma (o máx, …).
  - Allreduce: misma operación, pero CADA proceso recibe el resultado.
  - Analogía: todos rellenan la urna y todos leen el resultado en el
    tablón (no solo el presidente de mesa).
=============================================================================

OBJETIVO:
  - local = idProc + 1; Allreduce SUM → todos imprimen el mismo total.
  - Con -np 4: 1+2+3+4 = 10 en todos los ranks.

Parámetros:
  MPI_Allreduce(sendbuf, recvbuf, count, datatype, op, comm);
    No hay "root": el resultado va a recvbuf de TODOS.

Compilar:  mpicc -Wall -o U04_Allreduce U04_Allreduce.c
Ejecutar:  mpirun -np 4 ./U04_Allreduce

Guía: material/procesamientoparalelo/TEORIA.md (cap. 4)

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
    int total;

    MPI_Init(&argc, &argv);
    MPI_Comm_rank(MPI_COMM_WORLD, &idProc);

    local = idProc + 1;
    printf("Proceso %d aporta local=%d\n", idProc, local);

    /*
    TODOS llaman. Tras esto, total es la suma en CADA proceso.
    */
    MPI_Allreduce(&local, &total, 1, MPI_INT, MPI_SUM, MPI_COMM_WORLD);

    printf("Proceso %d ve total=%d\n", idProc, total);

    MPI_Finalize();
    return 0;
}
