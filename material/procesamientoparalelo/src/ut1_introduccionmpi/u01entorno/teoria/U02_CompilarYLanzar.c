/*
U02 — Compilar y lanzar (recordatorio en código).

=============================================================================
MODELO MENTAL:
  - gcc solo compila C "normal". MPI es una BIBLIOTECA: hace falta mpicc
    (o flags que enlacen la lib). Sin eso: error de enlazado o fallo raro.
  - mpirun -np N = "abre N copias de este programa". Esos N son los
    procesos ESTÁTICOS (los del enunciado UNED al arrancar).
  - Proceso MPI ≠ hilo (thread). Cada copia tiene su memoria. Tampoco
    confundas con "proceso del SO" en abstracto: aquí nos importa el
    rank dentro de MPI_COMM_WORLD.
=============================================================================

OBJETIVO:
  - Imprimir size tras Init y ver que cambia si cambias -np.
  - Interiorizar: mpicc + mpirun, no el botón ▶ de VS Code.

Compilar:  mpicc -Wall -o U02_CompilarYLanzar U02_CompilarYLanzar.c
Ejecutar:  mpirun -np 2 ./U02_CompilarYLanzar
           mpirun -np 8 ./U02_CompilarYLanzar

Guía humana: material/procesamientoparalelo/MPI_DESDE_CERO.md

Autor: Agustin. A. Marquez. Pina
Contacto: agu1406@outlook.es
Sitio: https://agustinmarquez.dev
Repositorio GitHub: https://github.com/Agu1406/ClasesParticulares
*/

#include <mpi.h>
#include <stdio.h>

int main(int argc, char *argv[]) {
    int size;

    MPI_Init(&argc, &argv);

    /*
    MPI_Comm_size pregunta cuántos procesos hay en el comunicador.
    MPI_COMM_WORLD = todos los procesos arrancados con mpirun -np N.
    */
    MPI_Comm_size(MPI_COMM_WORLD, &size);

    printf("Procesos estaticos en MPI_COMM_WORLD: %d\n", size);
    printf("(Prueba otra vez con distinto -np)\n");

    MPI_Finalize();
    return 0;
}
