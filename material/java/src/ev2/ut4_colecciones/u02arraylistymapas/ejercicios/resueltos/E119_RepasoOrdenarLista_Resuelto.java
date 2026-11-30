package ev2.ut4_colecciones.u02arraylistymapas.ejercicios.resueltos;

import java.util.ArrayList;
import java.util.Collections;

/**
 * OBJETIVO: Ordena ArrayList de nombres con Collections.sort.
 *
 * SOLUCIÓN: Orden lexicografico.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E119_RepasoOrdenarLista_Resuelto {

    public static void main(String[] args) {
            ArrayList<String> nombres = new ArrayList<>();
                    nombres.add("Carlos");
                    nombres.add("Ana");
                    nombres.add("Luis");
                    Collections.sort(nombres);
                    System.out.println(nombres);
        }
}
