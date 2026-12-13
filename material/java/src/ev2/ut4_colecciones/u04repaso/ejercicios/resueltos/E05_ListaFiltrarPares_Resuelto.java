package ev2.ut4_colecciones.u04repaso.ejercicios.resueltos;

import java.util.ArrayList;
import java.util.Scanner;

/**
 * OBJETIVO:Lee seis enteros por teclado en un ArrayList<Integer>. Crea una segunda lista solo
 * con los pares y muestra las dos listas y cuantos pares hay.
 *
 * SOLUCIÓN:Un primer for lee y guarda los numeros. Un for-each recorre la lista y copia a la
 * segunda solo los que cumplen numero % 2 == 0.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/agustinmarquez.dev">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E05_ListaFiltrarPares_Resuelto {
    public static void main(String[] args) {
        Scanner teclado;
        ArrayList<Integer> numeros, pares;
        teclado = new Scanner(System.in);
        numeros = new ArrayList<>();
        pares = new ArrayList<>();
        int contador;

        for (contador = 1; contador <= 6; contador++) {
            System.out.print("Numero " + contador + ": ");
            numeros.add(Integer.parseInt(teclado.nextLine()));
        }

        for (int numero : numeros) {
            if (numero % 2 == 0) {
                pares.add(numero);
            }
        }

        System.out.println("Todos: " + numeros);
        System.out.println("Pares: " + pares);
        System.out.println("Cantidad de pares: " + pares.size());
    }
}
