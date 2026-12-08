#include <mpi.h>
#include <stdio.h>

/*
U03 — MPI_ANY_SOURCE y MPI_Status.

=============================================================================
MODELO MENTAL (mostrador):
  - Hasta ahora el Recv decía "espero al rank 0" (origen fijo).
  - ANY_SOURCE = "cojo el primer mensaje que llegue, da igual de quién".
  - Tras el Recv, estado.MPI_SOURCE dice QUIÉN envió; MPI_TAG el tag real.
  - Útil cuando varios esclavos contestan y no sabes el orden.
=============================================================================

OBJETIVO:
  - Ranks 1 y 2 envían su token al 0 (orden no garantizado).
  - El 0 hace dos Recv con ANY_SOURCE e imprime de quién vino cada uno.

Compilar:  mpicc -Wall -o U03_AnySourceYStatus U03_AnySourceYStatus.c
Ejecutar:  mpirun -np 3 ./U03_AnySourceYStatus

Guía: material/procesamientoparalelo/TEORIA.md (cap. 7)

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
    int mensaje;
    int token;
    MPI_Status estado;

    MPI_Init(&argc, &argv);

    MPI_Comm_size(MPI_COMM_WORLD, &totalProcesos);
    MPI_Comm_rank(MPI_COMM_WORLD, &identificador);

    printf("Este es el proceso numero %d de un total de %d procesos\n",
           identificador, totalProcesos);

    if (identificador == 0) {
        printf("Proceso maestro\n");
    } else {
        printf("Proceso esclavo\n");
    }

    if (totalProcesos < 3) {
        if (identificador == 0) {
            fprintf(stderr, "Necesitas mpirun -np 3\n");
        }
        MPI_Finalize();
        return 1;
    }

    if (identificador == 0) {
        /*
        Dos mensajes entrantes (de 1 y de 2). No sabemos cuál llega antes.
        ANY_SOURCE + estado nos lo dice después de cada Recv.
        */
        for (mensaje = 1; mensaje <= 2; mensaje++) {
            MPI_Recv(&token, 1, MPI_INT, MPI_ANY_SOURCE, Etiqueta1,
                     MPI_COMM_WORLD, &estado);
            printf("Proceso maestro ha recibido exitosamente un mensaje\n");
            printf("DATOS DEL MENSAJE RECIBIDO:\n"
                   "- Token recibido: %d\n"
                   "- Rank de origen: %d\n"
                   "- Etiqueta del mensaje: %d\n",
                   token, estado.MPI_SOURCE, estado.MPI_TAG);
        }
    } else if (identificador == 1 || identificador == 2) {
        /* El mensaje es distinto según quién lo envíe (100 o 200). */
        token = identificador * 100;

        MPI_Send(&token, 1, MPI_INT, 0, Etiqueta1, MPI_COMM_WORLD);
        printf("Proceso numero %d ha enviado exitosamente un mensaje\n",
               identificador);
    }

    MPI_Finalize();
    return 0;
}
