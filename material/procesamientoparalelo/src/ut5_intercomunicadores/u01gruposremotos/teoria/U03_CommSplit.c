/*
U03 — MPI_Comm_split (partir el comunicador por "color").

=============================================================================
MODELO MENTAL (dos aulas):
  - WORLD tiene a todos. A veces quieres subgrupos: pares / impares,
    o "equipo A / equipo B" como en la práctica de intercomms.
  - Comm_split: cada proceso elige un color (int).
      Mismo color → mismo subcomunicador nuevo.
      color = MPI_UNDEFINED → ese proceso NO entra en ningún subgrupo.
  - Dentro del subcomm, los ranks se RENÚMERAN desde 0.
=============================================================================

OBJETIVO:
  - color = idProc % 2 (pares / impares).
  - Cada uno imprime su rank en WORLD y su rank en el subcomm.

Compilar:  mpicc -Wall -o U03_CommSplit U03_CommSplit.c
Ejecutar:  mpirun -np 4 ./U03_CommSplit

Guía: material/procesamientoparalelo/TEORIA.md (cap. 6)
Puente: ut6_examenes/practicas/...ej3intercomms/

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
    int color;
    int clave;
    int rankSub;
    int sizeSub;
    MPI_Comm subcomm;

    MPI_Init(&argc, &argv);
    MPI_Comm_rank(MPI_COMM_WORLD, &idProc);
    MPI_Comm_size(MPI_COMM_WORLD, &size);

    /*
    color 0 = pares, color 1 = impares.
    key = idProc: orden sugerido dentro del subgrupo (ranks bajos primero).
    */
    color = idProc % 2;
    clave = idProc;

    MPI_Comm_split(MPI_COMM_WORLD, color, clave, &subcomm);

    MPI_Comm_rank(subcomm, &rankSub);
    MPI_Comm_size(subcomm, &sizeSub);

    printf("WORLD rank=%d → color=%d → subcomm rank=%d de %d\n",
           idProc, color, rankSub, sizeSub);

    /*
    Ejemplo mínimo: solo el rank 0 de CADA subgrupo habla.
    */
    if (rankSub == 0) {
        printf("  (portavoz color %d) somos %d procesos en este subcomm\n",
               color, sizeSub);
    }

    MPI_Comm_free(&subcomm);
    MPI_Finalize();
    return 0;
}
