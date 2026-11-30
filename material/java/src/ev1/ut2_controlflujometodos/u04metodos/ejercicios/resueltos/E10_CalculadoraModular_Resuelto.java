package ev1.ut2_controlflujometodos.u04metodos.ejercicios.resueltos;

import java.util.Scanner;

/**
 * OBJETIVO: Crea los metodos int sumar, restar y multiplicar, con dos enteros cada uno, y el
 * metodo void mostrarResultados, que reciba los tres resultados e imprima uno por linea. En main
 * lee dos enteros y llama a todos.
 *
 * SOLUCIÓN: Cada operacion vive en su metodo. main lee los datos, guarda los tres retornos y se
 * los pasa a mostrarResultados.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E10_CalculadoraModular_Resuelto {
    public static int sumar(int primero, int segundo) {
        return primero + segundo;
    }

    public static int restar(int primero, int segundo) {
        return primero - segundo;
    }

    public static int multiplicar(int primero, int segundo) {
        return primero * segundo;
    }

    public static void mostrarResultados(int suma, int resta, int producto) {
        System.out.println("Suma: " + suma);
        System.out.println("Resta: " + resta);
        System.out.println("Producto: " + producto);
    }

    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int primero;
        int segundo;
        System.out.print("Primer numero: ");
        primero = teclado.nextInt();
        System.out.print("Segundo numero: ");
        segundo = teclado.nextInt();
        mostrarResultados(sumar(primero, segundo), restar(primero, segundo), multiplicar(primero, segundo));
    }
}
