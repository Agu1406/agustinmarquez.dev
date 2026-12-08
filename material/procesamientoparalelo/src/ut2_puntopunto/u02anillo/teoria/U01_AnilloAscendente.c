/*
U01 — Anillo ascendente (token).

=============================================================================
MODELO MENTAL (pasar la pelota en círculo):
  - Rangos 0 → 1 → 2 → … → size-1 → otra vez 0.
  - Vecino DERECHO (siguiente) = (idProc + 1) % size
  - Vecino IZQUIERDO (anterior) = (idProc - 1 + size) % size
    (el +size evita negativos al restar).
  - El 0 ARRANCA el token (Send al derecho) y al final lo RECIBE del
    izquierdo (cierra el anillo). Los demás: Recv del izquierdo, ++, Send
    al derecho.
  - Patrón clave en exámenes UNED y en la práctica ej1.
=============================================================================

OBJETIVO:
  - Ver el token dar la vuelta e incrementarse en cada salto.
  - Memorizar las fórmulas de vecinos con módulo.

Compilar:  mpicc -Wall -o U01_AnilloAscendente U01_AnilloAscendente.c
Ejecutar:  mpirun -np 4 ./U01_AnilloAscendente

Guía humana: material/procesamientoparalelo/MPI_DESDE_CERO.md

Autor: Agustin. A. Marquez. Pina
Contacto: agu1406@outlook.es
Sitio: https://agustinmarquez.dev
Repositorio GitHub: https://github.com/Agu1406/ClasesParticulares
*/

#include <mpi.h>
#include <stdio.h>

#define Tag1 1

int main(int argc, char *argv[]) {
    int idProc;
    int size;
    int token;
    int der;
    int izq;
    MPI_Status status;

    MPI_Init(&argc, &argv);
    MPI_Comm_rank(MPI_COMM_WORLD, &idProc);
    MPI_Comm_size(MPI_COMM_WORLD, &size);

    der = (idProc + 1) % size;
    izq = (idProc - 1 + size) % size;

    if (idProc == 0) {
        /*
        El 0 no hace Recv primero: envía el token y LUEGO espera que
        vuelva por el izquierdo (si Recv primero con size>1 y nadie
        ha enviado aún → deadlock).
        */
        token = 7;
        printf("0 inicia token=%d -> %d\n", token, der);
        MPI_Send(&token, 1, MPI_INT, der, Tag1, MPI_COMM_WORLD);
        MPI_Recv(&token, 1, MPI_INT, izq, Tag1, MPI_COMM_WORLD, &status);
        printf("0 cierra el anillo, token=%d\n", token);
    } else {
        MPI_Recv(&token, 1, MPI_INT, izq, Tag1, MPI_COMM_WORLD, &status);
        token++;
        printf("%d recibe, incrementa a %d, envia a %d\n", idProc, token, der);
        MPI_Send(&token, 1, MPI_INT, der, Tag1, MPI_COMM_WORLD);
    }

    MPI_Finalize();
    return 0;
}
