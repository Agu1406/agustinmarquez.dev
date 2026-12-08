/*
U02 — MPI_Scatter y MPI_Gather (repartir y recoger trozos).

=============================================================================
MODELO MENTAL (baraja de cartas):
  - Scatter: el root tiene un montón (array) y reparte UNA carta a cada
    proceso (aquí 1 entero por rank).
  - Gather: cada proceso tiene una carta; el root recoge todas en un array.

  Bcast = todos reciben el MISMO valor.
  Scatter = cada uno recibe un TROZO DISTINTO del array del root.
=============================================================================

OBJETIVO:
  - Ver sendbuf en el 0: 10, 20, 30, 40… (según -np).
  - Cada rank recibe su trozo en local; lo modifica; Gather lo junta otra vez.

Parámetros (idea):
  MPI_Scatter(sendbuf, sendcount, sendtype,
              recvbuf, recvcount, recvtype, root, comm);
    sendcount = cuántos elementos ENVÍA el root A CADA proceso (aquí 1)
    recvcount = cuántos recibe CADA proceso (aquí 1)

  MPI_Gather(sendbuf, sendcount, sendtype,
             recvbuf, recvcount, recvtype, root, comm);
    En el root, recvbuf debe ser grande: size * recvcount.

Compilar:  mpicc -Wall -o U02_ScatterGather U02_ScatterGather.c
Ejecutar:  mpirun -np 4 ./U02_ScatterGather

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
    int size;
    /* Solo el root rellena sendbuf; el resto puede dejar basura (no se lee) */
    int sendbuf[8];
    int local;
    int recvbuf[8];
    int i;

    MPI_Init(&argc, &argv);
    MPI_Comm_rank(MPI_COMM_WORLD, &idProc);
    MPI_Comm_size(MPI_COMM_WORLD, &size);

    /*
    =========================================================================
    PRIMERA PARTE — Root prepara el array a repartir
    =========================================================================
    Con -np 4: sendbuf[0..3] = 10, 20, 30, 40.
    El rank i debería recibir (i+1)*10 tras el Scatter.
    */
    if (idProc == 0) {
        for (i = 0; i < size; i++) {
            sendbuf[i] = (i + 1) * 10;
        }
        printf("Root 0: voy a repartir ");
        for (i = 0; i < size; i++) {
            printf("%d ", sendbuf[i]);
        }
        printf("\n");
    }

    /*
    =========================================================================
    SEGUNDA PARTE — Scatter: TODOS llaman
    =========================================================================
    Cada proceso escribe SU entero en &local.
    */
    MPI_Scatter(sendbuf, 1, MPI_INT, &local, 1, MPI_INT, 0, MPI_COMM_WORLD);
    printf("%d recibio local=%d\n", idProc, local);

    /*
    =========================================================================
    TERCERA PARTE — Cada uno transforma su trozo y Gather lo junta
    =========================================================================
    local = local + idProc → el root verá 10+0, 20+1, 30+2, ...
    */
    local = local + idProc;
    MPI_Gather(&local, 1, MPI_INT, recvbuf, 1, MPI_INT, 0, MPI_COMM_WORLD);

    if (idProc == 0) {
        printf("Gather en 0: ");
        for (i = 0; i < size; i++) {
            printf("%d ", recvbuf[i]);
        }
        printf("\n");
    }

    MPI_Finalize();
    return 0;
}
