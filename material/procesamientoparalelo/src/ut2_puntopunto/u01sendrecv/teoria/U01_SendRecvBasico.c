#include <mpi.h>
#include <stdio.h>

/*
U01 — Primer mensaje: Send / Recv (punto a punto).

=============================================================================
MODELO MENTAL (WhatsApp entre procesos):
  - El proceso 0 (maestro) ENVÍA el número 1406 al proceso 1 (esclavo).
  - El proceso 1 lo RECIBE y lo imprime.
  - Los demás ranks (si hubiera) no participan en este ejemplo.

  IMPORTANTE: dato_original (en el 0) y dato_recibido (en el 1) son
  variables DISTINTAS. Send COPIA el valor. No es memoria compartida.

  TODOS ejecutan este mismo main. Los if (identificador == …) deciden
  el papel de cada copia.
=============================================================================

Parámetros (examen):

  MPI_Send(buf, count, datatype, dest, tag, comm);
  MPI_Recv(buf, count, datatype, source, tag, comm, &estado);

Compilar:  mpicc -Wall -o U01_SendRecvBasico U01_SendRecvBasico.c
Ejecutar:  mpirun -np 2 ./U01_SendRecvBasico

Guía: material/procesamientoparalelo/TEORIA.md (cap. 3)

Autor: Agustin. A. Marquez. Pina
Contacto: agu1406@outlook.es
Sitio: https://agustinmarquez.dev
Repositorio GitHub: https://github.com/Agu1406/ClasesParticulares
*/

#define Etiqueta1 1

int main(int argc, char *argv[])
{
    int identificador;
    int totalProcesos;
    int dato_original;
    int dato_recibido;
    MPI_Status estado;

    /* Inicialización del MPI con argumentos. */
    MPI_Init(&argc, &argv);

    /* ¿Cuántos procesos hay en el comunicador global? */
    MPI_Comm_size(MPI_COMM_WORLD, &totalProcesos);

    /* Rango (rank) de este proceso. */
    MPI_Comm_rank(MPI_COMM_WORLD, &identificador);

    printf("Este es el proceso número %d de un total de %d procesos\n",
           identificador, totalProcesos);

    /*
    Buenas prácticas: el 0 es el maestro (director de orquesta);
    el resto, esclavos.
    */
    if (identificador == 0) {
        printf("Proceso maestro\n");
    } else {
        printf("Proceso esclavo\n");
    }

    if (totalProcesos < 2) {
        if (identificador == 0) {
            fprintf(stderr, "Necesitas mpirun -np 2 (o mas)\n");
        }
        MPI_Finalize();
        return 1;
    }

    if (identificador == 0) {
        dato_original = 1406;

        /*
        MPI_Send => manda una copia de lo que hay en &dato_original:
          - buf:      &dato_original
          - count:    1
          - datatype: MPI_INT
          - dest:     1 (rank destino)
          - tag:      Etiqueta1
          - comm:     MPI_COMM_WORLD
        */
        MPI_Send(&dato_original, 1, MPI_INT, 1, Etiqueta1, MPI_COMM_WORLD);
        printf("Proceso maestro ha enviado un mensaje exitosamente\n");
    }

    if (identificador == 1) {
        /*
        MPI_Recv => escribe la copia recibida en &dato_recibido:
          - source: 0 (maestro)
          - tag:    Etiqueta1 (mismo que el Send)
          - estado: origen y etiqueta reales tras el Recv
        */
        MPI_Recv(&dato_recibido, 1, MPI_INT, 0, Etiqueta1, MPI_COMM_WORLD,
                 &estado);
        printf("Proceso esclavo ha recibido un mensaje exitosamente\n");
        printf("DATOS DEL MENSAJE RECIBIDO:\n"
               "- Dato recibido: %d.\n"
               "- Rank de origen: %d.\n"
               "- Etiqueta del mensaje: %d.\n",
               dato_recibido, estado.MPI_SOURCE, estado.MPI_TAG);
    }

    MPI_Finalize();
    return 0;
}
