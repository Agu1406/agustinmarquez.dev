package ev2.ut4_colecciones.u01arrays.teoria;

import java.util.Scanner;

/**
 * Operaciones con dos arrays: suma posicion a posicion, unir, totales e interna.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 13/12/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/agustinmarquez.dev">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class U05_SumarArrays {

    public static void imprimir(int[] datos) {
        int indice;

        for (indice = 0; indice < datos.length; indice++) {
            System.out.print(datos[indice] + " ");
        }
        System.out.println();
    }

    public static int[] sumarPosicion(int[] a, int[] b) {
        int[] resultado;
        int indice;

        resultado = new int[a.length];
        for (indice = 0; indice < a.length; indice++) {
            resultado[indice] = a[indice] + b[indice];
        }
        return resultado;
    }

    public static int[] unir(int[] a, int[] b) {
        int[] resultado;
        int indice;
        int destino;

        resultado = new int[a.length + b.length];
        destino = 0;
        for (indice = 0; indice < a.length; indice++) {
            resultado[destino] = a[indice];
            destino++;
        }
        for (indice = 0; indice < b.length; indice++) {
            resultado[destino] = b[indice];
            destino++;
        }
        return resultado;
    }

    public static int sumaTotal(int[] datos) {
        int total;
        int indice;

        total = 0;
        for (indice = 0; indice < datos.length; indice++) {
            total += datos[indice];
        }
        return total;
    }

    public static void main(String[] args) {
        Scanner teclado;
        int opcion;
        int[] arrayA;
        int[] arrayB;
        int[] resultado;
        int totalA;
        int totalB;

        teclado = new Scanner(System.in);
        arrayA = new int[] { 1, 2, 3, 4, 5 };
        arrayB = new int[] { 10, 20, 30, 40, 50 };

        do {
            System.out.println("\n¡Opciones del menu!\n"
                    + "[1] - Suma posicion a posicion\n"
                    + "[2] - Unir A y B\n"
                    + "[3] - Total A + total B\n"
                    + "[4] - Suma interna de un array\n"
                    + "[0] - Salir");
            System.out.print("Opcion: ");
            opcion = teclado.nextInt();
            switch (opcion) {
            case 1:
                resultado = sumarPosicion(arrayA, arrayB);
                System.out.print("Suma A+B: ");
                imprimir(resultado);
                break;
            case 2:
                resultado = unir(arrayA, arrayB);
                System.out.print("Unido: ");
                imprimir(resultado);
                break;
            case 3:
                totalA = sumaTotal(arrayA);
                totalB = sumaTotal(arrayB);
                System.out.println("totalA=" + totalA + " totalB=" + totalB + " suma=" + (totalA + totalB));
                break;
            case 4:
                System.out.println("Suma arrayA=" + sumaTotal(arrayA));
                break;
            case 0:
                System.out.println("Hasta luego");
                break;
            default:
                System.out.println("Opcion no valida");
                break;
            }
        } while (opcion != 0);
    }
}
