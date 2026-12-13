package ev2.ut4_colecciones.u02arraylistymapas.ejercicios.resueltos;

import java.util.ArrayList;

/**
 * OBJETIVO: De 4, 12, 7, 18 y 10 crea otra lista solo con los valores mayores o iguales que 10.
 *
 * SOLUCIÓN: El for-each anade a la lista nueva solo cuando n es mayor o igual que 10.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/agustinmarquez.dev">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E17_ArrayListFiltrarMayores_Resuelto {

    public static void main(String[] args) {
            ArrayList<Integer> original, filtrada;
            original = new ArrayList<>();
            filtrada = new ArrayList<>();

            original.add(4);
            original.add(12);
            original.add(7);
            original.add(18);
            original.add(10);

            for (int n : original) {
                if (n >= 10) {
                    filtrada.add(n);
                }
            }

            System.out.println("Original: " + original);
            System.out.println("Filtrada (>=10): " + filtrada);
        }
}
