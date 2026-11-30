package ev2.ut4_colecciones.u02arraylistymapas.ejercicios.resueltos;

import java.util.ArrayList;

/**
 * OBJETIVO: Rellena un ArrayList de Integer con 2, 4 y 6. Imprime la lista con println directo.
 *
 * SOLUCIÓN: ArrayList implementa toString y muestra el contenido entre corchetes.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E10_ArrayListToString_Resuelto {

    public static void main(String[] args) {
            ArrayList<Integer> pares = new ArrayList<>();
                    pares.add(2);
                    pares.add(4);
                    pares.add(6);
                    System.out.println(pares);
        }
}
