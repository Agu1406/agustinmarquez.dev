package ev2.EX2.E03_Examen.E01_ParkingPlazas;

import java.util.Scanner;

/**
 * OBJETIVO: Parking 5x4 con entradas y salidas.
 *
 * SOLUCIÓN: Validar plaza y estado con IllegalArgumentException; capturar y mostrar el mensaje.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 05/12/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/agustinmarquez.dev">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class Done {

    /** Comprueba que la plaza este dentro del parking 5x4. */
    public static void validarPlaza(int fila, int columna) {
        if (fila < 1 || fila > 5 || columna < 1 || columna > 4) {
            throw new IllegalArgumentException("Plaza " + fila + "-" + columna + " no existe");
        }
    }

    /** Marca la plaza como ocupada si estaba libre. */
    public static void entrar(boolean[][] parking, int fila, int columna) {
        validarPlaza(fila, columna);
        if (parking[fila - 1][columna - 1]) {
            throw new IllegalArgumentException("Plaza " + fila + "-" + columna + " ya ocupada");
        }
        parking[fila - 1][columna - 1] = true;
    }

    /** Marca la plaza como libre si estaba ocupada. */
    public static void salir(boolean[][] parking, int fila, int columna) {
        validarPlaza(fila, columna);
        if (!parking[fila - 1][columna - 1]) {
            throw new IllegalArgumentException("Plaza " + fila + "-" + columna + " ya libre");
        }
        parking[fila - 1][columna - 1] = false;
    }

    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        boolean[][] parking;
        String operacion;
        int fila, columna, libres, filaActual, columnaActual, tokenFinal;

        parking = new boolean[5][4];
        libres = 20;

        operacion = teclado.next();
        while (!operacion.equals("0")) {
            fila = teclado.nextInt();
            columna = teclado.nextInt();
            try {
                if (operacion.equals("E")) {
                    entrar(parking, fila, columna);
                    libres--;
                } else if (operacion.equals("S")) {
                    salir(parking, fila, columna);
                    libres++;
                }
            } catch (IllegalArgumentException error) {
                System.out.println(error.getMessage());
            }
            operacion = teclado.next();
        }
        tokenFinal = teclado.nextInt();

        filaActual = 0;
        while (filaActual < 5) {
            System.out.print((filaActual + 1) + " ");
            columnaActual = 0;
            while (columnaActual < 4) {
                if (parking[filaActual][columnaActual]) {
                    System.out.print("X");
                } else {
                    System.out.print(".");
                }
                columnaActual++;
            }
            System.out.println();
            filaActual++;
        }
        System.out.println("Libres: " + libres);
    }
}
