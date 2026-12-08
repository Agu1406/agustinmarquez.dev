/*
U01 — MPI_Bcast (colectiva: el mismo dato para todos).

=============================================================================
MODELO MENTAL (megáfono):
  - Hasta ahora Send/Recv era WhatsApp de uno a uno.
  - Bcast = el root (aquí el 0) dice un número por el megáfono
    y TODOS los del comunicador lo oyen (incluido el propio root).
  - TODOS deben llamar a MPI_Bcast (no solo el que envía).
    Si alguien no llama, el resto puede quedarse colgado.
=============================================================================

OBJETIVO:
  - Ver que el 0 pone dato=99 y, tras Bcast, todos imprimen 99.
  - Distinguir colectiva vs punto a punto.

Parámetros (memorizar):
  MPI_Bcast(buf, count, datatype, root, comm);
    buf   = dirección del dato (&dato) — en el root es el valor a repartir;
            en los demás es donde se escribe lo recibido
    root  = quién aporta el valor original (aquí 0)
    comm  = normalmente MPI_COMM_WORLD

Compilar:  mpicc -Wall -o U01_Bcast U01_Bcast.c
Ejecutar:  mpirun -np 4 ./U01_Bcast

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
    /* Antes del Bcast: solo el 0 tendrá 99; el resto sigue en -1 */
    int dato = -1;

    MPI_Init(&argc, &argv);
    MPI_Comm_rank(MPI_COMM_WORLD, &idProc);

    /*
    =========================================================================
    PRIMERA PARTE — Solo el root prepara el valor
    =========================================================================
    Los demás NO ponen 99. Si lo hicieran, Bcast igual pisa su buf
    con lo que manda el root (el valor del root manda).
    */
    if (idProc == 0) {
        dato = 99;
        printf("Root 0: preparo dato=%d para repartir\n", dato);
    } else {
        printf("Proceso %d: antes del Bcast dato=%d (aún no sé el del root)\n",
               idProc, dato);
    }

    /*
    =========================================================================
    SEGUNDA PARTE — Bcast: TODOS llaman
    =========================================================================
    Analogía: todos se ponen el auricular; el root habla.
    count=1, MPI_INT, root=0.
    */
    MPI_Bcast(&dato, 1, MPI_INT, 0, MPI_COMM_WORLD);

    /*
    Tras Bcast, dato debe ser 99 en todos (con -np 4: cuatro líneas con 99).
    */
    printf("%d tiene dato=%d\n", idProc, dato);

    MPI_Finalize();
    return 0;
}
