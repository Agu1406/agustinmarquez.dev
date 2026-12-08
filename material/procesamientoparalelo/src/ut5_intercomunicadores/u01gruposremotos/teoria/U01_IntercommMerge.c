/*
U01 — MPI_Intercomm_merge (unir padres + hijos en un solo intracomm).

=============================================================================
MODELO MENTAL (dos chats → una sala):
  1) Tras Spawn tienes un INTER-communicador: dos grupos (padres | hijos)
     que se hablan "de un lado al otro" (Send a rank remoto).
  2) Merge fusiona esos dos grupos en UN intra-communicador:
     ahora todos tienen ranks 0..N-1 en la misma "sala" y puedes usar
     Scatter / Gather / Reduce "normales" (como en WORLD).
  3) Por qué importa en examen: las colectivas en intercomm son un lío;
     muchos enunciados piden merge y luego Reduce sobre el intracomm.
=============================================================================

OBJETIVO:
  - Padre spawnea M=3 hijos.
  - Ambos lados llaman Intercomm_merge (high=0 padres, high=1 hijos).
  - Reduce SUM de los ranks de los hijos hacia el root del intracomm.

Compilar:  mpicc -Wall -o U01_IntercommMerge U01_IntercommMerge.c
Ejecutar:  mpirun -np 1 ./U01_IntercommMerge

Guía humana: material/procesamientoparalelo/MPI_DESDE_CERO.md
  (sección spawn / intercommunicador)

Autor: Agustin. A. Marquez. Pina
Contacto: agu1406@outlook.es
Sitio: https://agustinmarquez.dev
Repositorio GitHub: https://github.com/Agu1406/ClasesParticulares
*/

#include <mpi.h>
#include <stdio.h>

#define M 3

int main(int argc, char *argv[]) {
    int idProc;
    int sizeIntra;
    MPI_Comm parent;
    MPI_Comm intercomm;
    MPI_Comm intracomm;
    int errcodes[M];
    int valor;
    int suma = 0;

    MPI_Init(&argc, &argv);

    /* ¿Me spawnearon o soy estático? (misma pregunta que UT4) */
    MPI_Comm_get_parent(&parent);

    if (parent == MPI_COMM_NULL) {
        /*
        =====================================================================
        PAPEL: PADRE (estático)
        =====================================================================
        */
        MPI_Comm_spawn(argv[0], MPI_ARGV_NULL, M, MPI_INFO_NULL,
                       0, MPI_COMM_WORLD, &intercomm, errcodes);

        /*
        high=0 → el grupo LOCAL (padres) queda con los ranks bajos
        en el intracomm resultante.
        */
        MPI_Intercomm_merge(intercomm, 0, &intracomm);
        MPI_Comm_rank(intracomm, &idProc);
        MPI_Comm_size(intracomm, &sizeIntra);
        printf("Padre: en intracomm soy %d de %d\n", idProc, sizeIntra);

        /*
        El padre aporta 0; los hijos aportan su rank en intracomm.
        Reduce hacia root 0 del intracomm (el padre, con high=0).
        */
        valor = 0;
        MPI_Reduce(&valor, &suma, 1, MPI_INT, MPI_SUM, 0, intracomm);
        printf("Suma de ranks de hijos (aprox): mira que hijos aportan su rank\n");
        printf("Reduce total=%d\n", suma);

        MPI_Comm_free(&intracomm);
        MPI_Comm_free(&intercomm);
    } else {
        /*
        =====================================================================
        PAPEL: HIJO
        parent = intercomm hacia el padre (equivalente al intercomm del padre)
        high=1 → hijos con ranks altos tras el merge
        =====================================================================
        */
        MPI_Intercomm_merge(parent, 1, &intracomm);
        MPI_Comm_rank(intracomm, &idProc);
        valor = idProc;
        MPI_Reduce(&valor, &suma, 1, MPI_INT, MPI_SUM, 0, intracomm);
        MPI_Comm_free(&intracomm);
    }

    MPI_Finalize();
    return 0;
}
