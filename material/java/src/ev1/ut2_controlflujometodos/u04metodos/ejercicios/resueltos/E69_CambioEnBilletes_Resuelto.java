package ev1.ut2_controlflujometodos.u04metodos.ejercicios.resueltos;

import java.util.Scanner;

/**
 * OBJETIVO: Crea el metodo int cantidadDe, que reciba un importe y un valor y devuelva cuantas
 * veces cabe el valor en el importe, y el metodo void mostrarCambio, que desglose un importe en
 * billetes de 50, 20, 10, 5 y monedas de 2 y 1 euros. En main lee el importe.
 *
 * SOLUCIÓN: cantidadDe es una division entera. mostrarCambio la usa para cada valor y se queda con
 * el resto (%) para el siguiente.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E69_CambioEnBilletes_Resuelto {
    public static int cantidadDe(int importe, int valor) {
        return importe / valor;
    }

    public static void mostrarCambio(int importe) {
        System.out.println("Billetes de 50: " + cantidadDe(importe, 50));
        importe = importe % 50;
        System.out.println("Billetes de 20: " + cantidadDe(importe, 20));
        importe = importe % 20;
        System.out.println("Billetes de 10: " + cantidadDe(importe, 10));
        importe = importe % 10;
        System.out.println("Billetes de 5: " + cantidadDe(importe, 5));
        importe = importe % 5;
        System.out.println("Monedas de 2: " + cantidadDe(importe, 2));
        importe = importe % 2;
        System.out.println("Monedas de 1: " + cantidadDe(importe, 1));
    }

    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int importe;
        System.out.print("Importe en euros: ");
        importe = teclado.nextInt();
        mostrarCambio(importe);
    }
}
