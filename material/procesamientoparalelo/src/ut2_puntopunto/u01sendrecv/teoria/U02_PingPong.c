#include <mpi.h>
#include <stdio.h>

/*
U02 — Ping-pong entre 0 y 1.

=============================================================================
MODELO MENTAL (pelota):
  - 0 lanza (Send Etiqueta1) → 1 recibe, suma 1, devuelve (Send Etiqueta2)
    → 0 recibe.
  - Etiquetas distintas (ida / vuelta). El Recv pide la misma etiqueta
    que usó el Send.
  - DEADLOCK: si AMBOS hacen Recv primero, nadie envía. El 0 envía primero.
=============================================================================

Compilar:  mpicc -Wall -o U02_PingPong U02_PingPong.c
Ejecutar:  mpirun -np 2 ./U02_PingPong

Guía: material/procesamientoparalelo/TEORIA.md (cap. 3)

Autor: Agustin. A. Marquez. Pina
Contacto: agu1406@outlook.es
Sitio: https://agustinmarquez.dev
Repositorio GitHub: https://github.com/Agu1406/ClasesParticulares
*/

#define Etiqueta1 10
#define Etiqueta2 20

int main(int argc, char *argv[])
{
    int identificador;
    int totalProcesos;
    int token;
    MPI_Status estado;

    MPI_Init(&argc, &argv);

    MPI_Comm_size(MPI_COMM_WORLD, &totalProcesos);
    MPI_Comm_rank(MPI_COMM_WORLD, &identificador);

    printf("El proceso actual es el numero %d de un total de %d procesos\n",
           identificador, totalProcesos);

    if (identificador == 0) {
        printf("Proceso maestro\n");
    } else {
        printf("Proceso esclavo\n");
    }

    if (totalProcesos < 2) {
        if (identificador == 0) {
            fprintf(stderr, "Necesitas mpirun -np 2\n");
        }
        MPI_Finalize();
        return 1;
    }

    if (identificador == 0) {
        token = 1;

        /*
        Ida: maestro → esclavo (Etiqueta1).
          buf, count, datatype, dest=1, tag=Etiqueta1, WORLD
        */
        MPI_Send(&token, 1, MPI_INT, 1, Etiqueta1, MPI_COMM_WORLD);
        printf("Proceso maestro ha enviado exitosamente un mensaje\n");

        /*
        Vuelta: espera al esclavo (source=1, Etiqueta2).
        */
        MPI_Recv(&token, 1, MPI_INT, 1, Etiqueta2, MPI_COMM_WORLD, &estado);
        printf("Proceso maestro ha recibido exitosamente un mensaje\n");
        printf("DATOS DEL MENSAJE RECIBIDO:\n"
               "- Dato recibido: %d\n"
               "- Proceso de origen: %d\n"
               "- Etiqueta del mensaje: %d\n",
               token, estado.MPI_SOURCE, estado.MPI_TAG);

    } else if (identificador == 1) {
        MPI_Recv(&token, 1, MPI_INT, 0, Etiqueta1, MPI_COMM_WORLD, &estado);
        printf("Proceso esclavo ha recibido exitosamente un mensaje\n");
        printf("DATOS DEL MENSAJE RECIBIDO:\n"
               "- Dato recibido: %d\n"
               "- Proceso de origen: %d\n"
               "- Etiqueta del mensaje: %d\n",
               token, estado.MPI_SOURCE, estado.MPI_TAG);

        /* Aumento en 1 el valor recibido. */
        token++;

        MPI_Send(&token, 1, MPI_INT, 0, Etiqueta2, MPI_COMM_WORLD);
        printf("Proceso esclavo ha enviado exitosamente un mensaje\n");

    } else {
        printf("Proceso no autorizado en el programa\n");
    }

    MPI_Finalize();
    return 0;
}
