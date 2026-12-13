package ev2.ut4_colecciones.u04repaso.ejercicios.resueltos;

import java.util.ArrayList;
import java.util.Collections;
import java.util.Scanner;

/**
 * OBJETIVO:Lee cuatro nombres por teclado en un ArrayList<String>. Muestralos ordenados
 * alfabeticamente, elimina el primero de la lista ordenada y muestra la lista final.
 *
 * SOLUCIÓN:Collections.sort ordena la lista in situ. remove(0) elimina la primera posicion y
 * desplaza el resto, de modo que la lista final tiene tres nombres.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/agustinmarquez.dev">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E04_ListaNombresOrdenados_Resuelto {
    public static void main(String[] args) {
        Scanner teclado;
        ArrayList<String> nombres;
        teclado = new Scanner(System.in);
        nombres = new ArrayList<>();
        int contador;

        for (contador = 1; contador <= 4; contador++) {
            System.out.print("Nombre " + contador + ": ");
            nombres.add(teclado.nextLine());
        }

        Collections.sort(nombres);
        System.out.println("Ordenados: " + nombres);

        nombres.remove(0);
        System.out.println("Tras eliminar el primero: " + nombres);
    }
}
