package ev2.ut4_colecciones.u02arraylistymapas.ejercicios.resueltos;

import java.util.ArrayList;

/**
 * OBJETIVO: Lista 5,8,3. Recorre con for por indice e imprime posicion y valor.
 *
 * SOLUCIÓN: El for usa posicion de 0 a size()-1 y get.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E21_ArrayListRecorridoIndice_Resuelto {

    public static void main(String[] args) {
            ArrayList<Integer> nums = new ArrayList<>();
                    int posicion;
                    nums.add(5);
                    nums.add(8);
                    nums.add(3);
                    for (posicion = 0; posicion < nums.size(); posicion++) {
                        System.out.println(posicion + " -> " + nums.get(posicion));
                    }
        }
}
