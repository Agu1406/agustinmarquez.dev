package ev1.ut2_controlflujometodos.u01operadoresybasicos.ejercicios.resueltos;

import java.util.Random;
import java.util.Scanner;

/**
 * <p><b>OBJETIVO:</b> Lee un mínimo y un máximo por teclado y muestra un entero aleatorio
 * entre ambos, los dos incluidos.</p>
 *
 * <br>
 *
 * <p><b>SOLUCIÓN:</b> {@code minimo + aleatorio.nextInt(maximo - minimo + 1)}. Con 10 y 20
 * puede salir cualquier entero del 10 al 20.</p>
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://www.agustinmarquez.dev">Sitio web</a>
 */
public class E49_NumeroEnRango_Resuelto {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        Random aleatorio = new Random();
        int minimo;
        int maximo;
        int resultado;

        System.out.print("Minimo: ");
        minimo = teclado.nextInt();
        System.out.print("Maximo: ");
        maximo = teclado.nextInt();
        resultado = minimo + aleatorio.nextInt(maximo - minimo + 1);
        System.out.println(resultado);
    }
}
