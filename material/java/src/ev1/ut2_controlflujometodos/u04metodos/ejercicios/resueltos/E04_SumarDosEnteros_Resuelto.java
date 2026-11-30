package ev1.ut2_controlflujometodos.u04metodos.ejercicios.resueltos;

import java.util.Scanner;

/**
 * OBJETIVO: Crea el metodo int sumar, con dos int, que devuelva la suma. En main lee dos enteros
 * con teclado e imprime Suma: con el resultado.
 *
 * SOLUCIÓN: sumar devuelve primero + segundo. main lee los datos, guarda lo que devuelve el metodo
 * en una variable y lo imprime.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E04_SumarDosEnteros_Resuelto {
    public static int sumar(int primero, int segundo) {
        return primero + segundo;
    }

    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int primero;
        int segundo;
        int resultado;
        System.out.print("Primer numero: ");
        primero = teclado.nextInt();
        System.out.print("Segundo numero: ");
        segundo = teclado.nextInt();
        resultado = sumar(primero, segundo);
        System.out.println("Suma: " + resultado);
    }
}
