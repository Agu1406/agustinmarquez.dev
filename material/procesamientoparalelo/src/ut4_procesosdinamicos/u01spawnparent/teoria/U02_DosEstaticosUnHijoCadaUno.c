/*
U02 — Dos estáticos; cada uno spawnea 1 hijo (estilo examen 2025 P1).

=============================================================================
MODELO MENTAL:
  - mpirun -np 2 → DOS padres (estáticos) en MPI_COMM_WORLD.
  - Cada padre llama Spawn de 1 hijo POR SU CUENTA (COMM_SELF, root 0).
  - Cada hijo solo conoce a SU padre (get_parent).
  - Hablar hijo↔hijo exige más diseño (los padres conectan, o merge, etc.);
    ese lío completo se ve en UT6. Aquí: cada padre manda su rank al hijo
    y el hijo lo multiplica por 10 y lo devuelve.
=============================================================================

OBJETIVO:
  - Ver varios padres spawneando a la vez.
  - Nota: COMM_SELF + spawn local = "yo solo creo a mi hijo".

Compilar:  mpicc -Wall -o U02_DosEstaticosUnHijoCadaUno U02_DosEstaticosUnHijoCadaUno.c
Ejecutar:  mpirun -np 2 ./U02_DosEstaticosUnHijoCadaUno

Guía humana: material/procesamientoparalelo/MPI_DESDE_CERO.md
  (sección spawn)

Autor: Agustin. A. Marquez. Pina
Contacto: agu1406@outlook.es
Sitio: https://agustinmarquez.dev
Repositorio GitHub: https://github.com/Agu1406/ClasesParticulares
*/

#include <mpi.h>
#include <stdio.h>
#include <stdlib.h>
#include <time.h>

#define Tag1 1

int main(int argc, char *argv[]) {
    int idProc;
    int size;
    MPI_Comm parent;
    MPI_Comm intercomm;
    int errcodes[1];
    int dato;
    MPI_Status status;

    MPI_Init(&argc, &argv);
    MPI_Comm_get_parent(&parent);

    if (parent == MPI_COMM_NULL) {
        /*
        =====================================================================
        PAPEL: ESTÁTICO (padre)
        =====================================================================
        */
        MPI_Comm_rank(MPI_COMM_WORLD, &idProc);
        MPI_Comm_size(MPI_COMM_WORLD, &size);

        /*
        COMM_SELF: el "grupo local" del spawn soy yo solo.
        Así cada estático spawnea sin coordinar el spawn con el otro.
        */
        MPI_Comm_spawn(argv[0], MPI_ARGV_NULL, 1, MPI_INFO_NULL,
                       0, MPI_COMM_SELF, &intercomm, errcodes);

        dato = idProc;
        MPI_Send(&dato, 1, MPI_INT, 0, Tag1, intercomm);
        MPI_Recv(&dato, 1, MPI_INT, 0, Tag1, intercomm, &status);
        printf("Estatico %d: hijo devolvio %d\n", idProc, dato);
        MPI_Comm_free(&intercomm);
    } else {
        /*
        =====================================================================
        PAPEL: HIJO — solo habla con su padre (rank 0 en parent)
        =====================================================================
        */
        MPI_Comm_rank(MPI_COMM_WORLD, &idProc);
        MPI_Recv(&dato, 1, MPI_INT, 0, Tag1, parent, &status);
        printf("Hijo: mi padre estatico tenia rank %d\n", dato);
        dato = dato * 10;
        MPI_Send(&dato, 1, MPI_INT, 0, Tag1, parent);
    }

    MPI_Finalize();
    return 0;
}
