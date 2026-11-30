package ev1.ut2_controlflujometodos.u04metodos.ejercicios.resueltos;

import java.util.Scanner;

/**
 * OBJETIVO: Crea el metodo int leerEntero, que reciba el Scanner y un mensaje, y devuelva el
 * entero leido, y el metodo String parOImpar. main solo debe leer con leerEntero, llamar a
 * parOImpar e imprimir.
 *
 * SOLUCIÓN: Encapsular la lectura evita repetir System.out.print y nextInt. main se reduce a leer,
 * llamar e imprimir.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E63_MainCortoLeerCalcularMostrar_Resuelto {
    public static int leerEntero(Scanner teclado, String mensaje) {
        System.out.print(mensaje);
        return teclado.nextInt();
    }

    public static String parOImpar(int numero) {
        return numero % 2 == 0 ? "par" : "impar";
    }

    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int numero;
        numero = leerEntero(teclado, "Numero: ");
        System.out.println("El numero es " + parOImpar(numero));
    }
}
