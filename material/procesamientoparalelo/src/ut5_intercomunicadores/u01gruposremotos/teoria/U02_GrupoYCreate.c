/*
U02 — MPI_Group_incl + MPI_Intercomm_create (idea examen 2026 P2).

=============================================================================
MODELO MENTAL (lista VIP):
  - Tras spawn, el intercomm padre↔hijos ve a TODOS los hijos (0..M-1).
  - A veces el enunciado dice: "habla solo con los hijos pares"
    (o múltiplos de 3, etc.).
  - Group_incl = eliges un subconjunto de ranks del grupo remoto.
  - Intercomm_create = fabricas un NUEVO intercomm cuyo remoto es
    solo ese subconjunto. Padre y esos hijos deben llamar la pareja
    simétrica de create; si no, deadlock.
=============================================================================

OBJETIVO:
  - 1 padre spawnea 6 hijos.
  - Crea intercomm solo con hijos de rank par en el WORLD de los hijos.
  - Manda un entero a cada "par remoto" y recibe respuesta.

Compilar:  mpicc -Wall -o U02_GrupoYCreate U02_GrupoYCreate.c
Ejecutar:  mpirun -np 1 ./U02_GrupoYCreate

Guía humana: material/procesamientoparalelo/MPI_DESDE_CERO.md

Autor: Agustin. A. Marquez. Pina
Contacto: agu1406@outlook.es
Sitio: https://agustinmarquez.dev
Repositorio GitHub: https://github.com/Agu1406/ClasesParticulares
*/

#include <mpi.h>
#include <stdio.h>

#define M 6
#define Tag1 1

int main(int argc, char *argv[]) {
    int idProc;
    int size;
    MPI_Comm parent;
    MPI_Comm intercomm;
    MPI_Comm interPares;
    MPI_Group gWorld;
    MPI_Group gPares;
    MPI_Group gPadre;
    int errcodes[M];
    int ranksPares[M];
    int nPares = 0;
    int i;
    int dato;
    MPI_Status status;

    MPI_Init(&argc, &argv);
    MPI_Comm_get_parent(&parent);

    if (parent == MPI_COMM_NULL) {
        /*
        =====================================================================
        PAPEL: PADRE
        =====================================================================
        */
        MPI_Comm_spawn(argv[0], MPI_ARGV_NULL, M, MPI_INFO_NULL,
                       0, MPI_COMM_WORLD, &intercomm, errcodes);

        /* ranks remotos pares: 0, 2, 4 (con M=6) */
        for (i = 0; i < M; i++) {
            if (i % 2 == 0) {
                ranksPares[nPares++] = i;
            }
        }

        /*
        En el intercomm padre↔hijos:
          - Grupo local: padres (rank 0)
          - Grupo remoto: hijos 0..M-1
        Sacamos el grupo remoto, nos quedamos con los pares (Group_incl)
        y pedimos un intercomm nuevo solo hacia esos ranks.
        */
        MPI_Comm_remote_group(intercomm, &gWorld);
        MPI_Group_incl(gWorld, nPares, ranksPares, &gPares);
        MPI_Comm_group(MPI_COMM_WORLD, &gPadre);

        /*
        Intercomm_create (lado padre):
          local_comm = WORLD de padres
          local_leader = 0
          peer_comm = intercomm original
          remote_leader = ranksPares[0] (el menor par en el lado hijo)
          tag = Tag1 (debe coincidir con el create de los hijos)
        */
        MPI_Intercomm_create(MPI_COMM_WORLD, 0, intercomm, ranksPares[0],
                             Tag1, &interPares);
        /*
        Nota: los hijos PARES deben llamar la create simétrica (rama else).
        Los impares NO participan.
        */

        for (i = 0; i < nPares; i++) {
            dato = 10 * i;
            MPI_Send(&dato, 1, MPI_INT, i, Tag1, interPares);
        }
        for (i = 0; i < nPares; i++) {
            MPI_Recv(&dato, 1, MPI_INT, i, Tag1, interPares, &status);
            printf("Padre recibe de par-remoto %d: %d\n", i, dato);
        }

        MPI_Group_free(&gPares);
        MPI_Group_free(&gWorld);
        MPI_Group_free(&gPadre);
        MPI_Comm_free(&interPares);
        MPI_Comm_free(&intercomm);
    } else {
        /*
        =====================================================================
        PAPEL: HIJO
        Solo los pares crean interPares y hablan con el padre.
        =====================================================================
        */
        MPI_Comm_rank(MPI_COMM_WORLD, &idProc);
        MPI_Comm_size(MPI_COMM_WORLD, &size);

        if (idProc % 2 == 0) {
            /*
            peer_comm = parent (intercomm hacia el padre)
            local_leader = 0 (menor rank par en el WORLD de hijos)
            remote_leader = 0 (el padre en su lado)
            */
            MPI_Intercomm_create(MPI_COMM_WORLD, 0, parent, 0, Tag1, &interPares);
            MPI_Comm_rank(interPares, &idProc);
            MPI_Recv(&dato, 1, MPI_INT, 0, Tag1, interPares, &status);
            dato = dato + 1;
            MPI_Send(&dato, 1, MPI_INT, 0, Tag1, interPares);
            MPI_Comm_free(&interPares);
        }
        /* Impares: no llaman create; no se cuelgan en este ejemplo */
    }

    MPI_Finalize();
    return 0;
}
