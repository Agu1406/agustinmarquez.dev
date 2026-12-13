package ev2.ut4_colecciones.u04repaso.ejercicios.resueltos;

import java.util.ArrayList;
import java.util.List;
import java.util.Scanner;

/**
 * OBJETIVO:Escribe un metodo generico <T extends Comparable<T>> T maximo(List<T> lista) y usalo
 * con una lista de cuatro enteros leidos por teclado. Muestra el mayor.
 *
 * SOLUCIÓN:El metodo parte del primer elemento y lo sustituye cuando compareTo indica que otro
 * es mayor. El limite extends Comparable<T> hace posible esa comparacion.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/agustinmarquez.dev">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E09_GenericoMaximoLista_Resuelto {
    static <T extends Comparable<T>> T maximo(List<T> lista) {
        T mayor = lista.get(0);

        for (T elemento : lista) {
            if (elemento.compareTo(mayor) > 0) {
                mayor = elemento;
            }
        }
        return mayor;
    }

    public static void main(String[] args) {
        Scanner teclado;
        List<Integer> numeros;
        teclado = new Scanner(System.in);
        numeros = new ArrayList<>();
        int contador;

        for (contador = 1; contador <= 4; contador++) {
            System.out.print("Numero " + contador + ": ");
            numeros.add(Integer.parseInt(teclado.nextLine()));
        }

        System.out.println("El mayor es: " + maximo(numeros));
    }
}
