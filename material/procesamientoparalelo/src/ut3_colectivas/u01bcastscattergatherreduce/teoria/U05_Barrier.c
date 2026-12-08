/*
U05 — MPI_Barrier (sincronizar a todos).

=============================================================================
MODELO MENTAL (puerta del aula):
  - Barrier = nadie pasa hasta que hayan llegado TODOS los del comunicador.
  - No envía datos: solo sincroniza.
  - Útil antes de imprimir un resumen, medir tiempos, o asegurar que
    la fase A terminó en todos antes de la fase B.
=============================================================================

OBJETIVO:
  - Cada rank imprime "antes"; Barrier; luego "despues".
  - Sin Barrier, los "despues" se mezclan con "antes" de otros.
    Con Barrier, en la práctica verás el bloque después más agrupado
    (el orden exacto entre ranks sigue sin estar garantizado).

Compilar:  mpicc -Wall -o U05_Barrier U05_Barrier.c
Ejecutar:  mpirun -np 4 ./U05_Barrier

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

    MPI_Init(&argc, &argv);
    MPI_Comm_rank(MPI_COMM_WORLD, &idProc);

    printf("antes  rank=%d\n", idProc);

    /*
    TODOS deben llamar. Si uno no llega, el resto se queda aquí.
    */
    MPI_Barrier(MPI_COMM_WORLD);

    printf("despues rank=%d\n", idProc);

    MPI_Finalize();
    return 0;
}
