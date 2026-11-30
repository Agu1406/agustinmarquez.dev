package ev1.ut2_controlflujometodos.u04metodos.ejercicios.resueltos;

import java.util.Scanner;

/**
 * OBJETIVO: Crea el metodo void mostrarFicha, que reciba un String nombre y un int edad e imprima
 * Nombre: X, edad: Y. En main lee ambos datos con teclado.
 *
 * SOLUCIÓN: El orden de los argumentos en la llamada debe coincidir con el de los parametros:
 * primero el String y luego el int.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E13_VoidDosParametros_Resuelto {
    public static void mostrarFicha(String nombre, int edad) {
        System.out.println("Nombre: " + nombre + ", edad: " + edad);
    }

    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        String nombre;
        int edad;
        System.out.print("Nombre: ");
        nombre = teclado.nextLine();
        System.out.print("Edad: ");
        edad = teclado.nextInt();
        mostrarFicha(nombre, edad);
    }
}
