package ev2.ut4_colecciones.u03avanzadodatos.ejercicios.resueltos;

import java.util.ArrayList;
import java.util.List;
import java.util.Scanner;

/**
 * OBJETIVO:Escribe un metodo generico static <T> int contar(List<T> lista, T buscado) que
 * devuelva cuantas veces aparece un elemento. Lee cinco palabras y una palabra a buscar por
 * teclado y muestra el resultado.
 *
 * SOLUCIÓN:El metodo recorre la lista con for-each y compara con equals, no con ==. El mismo
 * codigo valdria para List<Integer> o cualquier otro tipo.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/agustinmarquez.dev">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E10_ContarAparicionesGenerico_Resuelto {
    static <T> int contar(List<T> lista, T buscado) {
        int total = 0;

        for (T elemento : lista) {
            if (elemento.equals(buscado)) {
                total++;
            }
        }
        return total;
    }

    public static void main(String[] args) {
        Scanner teclado;
        List<String> palabras;
        teclado = new Scanner(System.in);
        palabras = new ArrayList<>();
        String buscada;
        int contador;

        for (contador = 1; contador <= 5; contador++) {
            System.out.print("Palabra " + contador + ": ");
            palabras.add(teclado.nextLine());
        }
        System.out.print("Palabra a buscar: ");
        buscada = teclado.nextLine();

        System.out.println("Aparece " + contar(palabras, buscada) + " veces");
    }
}
