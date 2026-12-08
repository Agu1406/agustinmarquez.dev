#include <mpi.h>
#include <stdio.h>

/*
U04 — MPI_Iprobe (sondeo no bloqueante).

=============================================================================
MODELO MENTAL (mirar el buzón sin quedarte en la puerta):
  - MPI_Recv se BLOQUEA hasta que llega un mensaje.
  - MPI_Iprobe pregunta: "¿hay ya un mensaje?" y SIGUE.
      bandera == 1 → sí; puedes hacer Recv sin colgarte.
      bandera == 0 → aún no; vuelves a preguntar (o haces otra cosa).
  - Estilo práctica UNED ej2 (factoriales): el maestro sondea hijos.
=============================================================================

OBJETIVO:
  - El esclavo (1) espera un poco y luego envía.
  - El maestro (0) hace Iprobe en bucle hasta bandera=1; entonces Recv.

Compilar:  mpicc -Wall -o U04_IprobeNoBloqueante U04_IprobeNoBloqueante.c
Ejecutar:  mpirun -np 2 ./U04_IprobeNoBloqueante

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
    int bandera;
    int token;
    int intentos;
    int espera;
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

    if (totalProcesos < 2) {
        if (identificador == 0) {
            fprintf(stderr, "Necesitas mpirun -np 2\n");
        }
        MPI_Finalize();
        return 1;
    }

    if (identificador == 0) {
        /*
        Sondeo: no llamamos Recv hasta que Iprobe diga que hay mensaje.
        ANY_SOURCE = da igual de quién (aquí solo habla el 1).
        */
        intentos = 0;
        bandera = 0;
        while (bandera == 0) {
            MPI_Iprobe(MPI_ANY_SOURCE, Etiqueta1, MPI_COMM_WORLD, &bandera,
                       &estado);
            intentos++;
        }
        printf("Maestro: Iprobe encontro mensaje tras ~%d intentos\n",
               intentos);
        printf("Maestro: el estado del probe apunta a rank %d\n",
               estado.MPI_SOURCE);

        MPI_Recv(&token, 1, MPI_INT, estado.MPI_SOURCE, Etiqueta1,
                 MPI_COMM_WORLD, &estado);
        printf("Proceso maestro ha recibido exitosamente un mensaje\n");
        printf("DATOS DEL MENSAJE RECIBIDO:\n"
               "- Token recibido: %d\n"
               "- Rank de origen: %d\n"
               "- Etiqueta del mensaje: %d\n",
               token, estado.MPI_SOURCE, estado.MPI_TAG);

    } else if (identificador == 1) {
        /* Retraso artificial para que el maestro sondee un rato en vacio. */
        for (espera = 0; espera < 50000000; espera++) {
            /* vacio a proposito */
        }
        token = 77;
        MPI_Send(&token, 1, MPI_INT, 0, Etiqueta1, MPI_COMM_WORLD);
        printf("Proceso esclavo ha enviado exitosamente un mensaje "
               "(token=%d)\n",
               token);
    }

    MPI_Finalize();
    return 0;
}
