/*
U02 — Condicionar por rango (maestro / esclavos).

=============================================================================
MODELO MENTAL:
  - Todos ejecutan el MISMO main.
  - Con if (idProc == 0) decides quién hace de "jefe".
  - El 0 no es especial por magia: TÚ lo eliges con el if.
  - En clase: si todos leyeran de teclado a la vez, caos. Por eso a menudo
    solo el 0 lee y luego reparte (Bcast / Send). Aquí solo imprimimos.
=============================================================================

OBJETIVO:
  - Ver dos mensajes distintos: maestro vs esclavo.
  - Preparar el patrón "solo el cero habla / coordina".

Compilar:  mpicc -Wall -o U02_SoloElCeroHabla U02_SoloElCeroHabla.c
Ejecutar:  mpirun -np 3 ./U02_SoloElCeroHabla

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

    MPI_Init(&argc, &argv);
    MPI_Comm_rank(MPI_COMM_WORLD, &idProc);
    MPI_Comm_size(MPI_COMM_WORLD, &size);

    /*
    Misma pregunta en todos: ¿soy el 0?
    Solo UNA rama se ejecuta por proceso.
    */
    if (idProc == 0) {
        printf("Maestro: hay %d procesos estaticos\n", size);
    } else {
        printf("Esclavo %d: esperando ordenes...\n", idProc);
    }

    MPI_Finalize();
    return 0;
}
