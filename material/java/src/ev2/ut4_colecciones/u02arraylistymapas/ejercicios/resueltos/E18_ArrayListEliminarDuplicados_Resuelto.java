package ev2.ut4_colecciones.u02arraylistymapas.ejercicios.resueltos;

import java.util.ArrayList;

/**
 * OBJETIVO: De 1, 2, 2, 3, 1 y 4 crea una lista sin duplicados, sin usar un Set.
 *
 * SOLUCIÓN: Se anade un numero solo si contains dice que todavia no esta. El resultado es 1, 2,
 * 3 y 4.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/agustinmarquez.dev">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E18_ArrayListEliminarDuplicados_Resuelto {

    public static void main(String[] args) {
            ArrayList<Integer> original, sinDuplicados;
            original = new ArrayList<>();
            sinDuplicados = new ArrayList<>();

            original.add(1);
            original.add(2);
            original.add(2);
            original.add(3);
            original.add(1);
            original.add(4);

            for (int n : original) {
                if (!sinDuplicados.contains(n)) {
                    sinDuplicados.add(n);
                }
            }

            System.out.println("Original: " + original);
            System.out.println("Sin duplicados: " + sinDuplicados);
        }
}
