package ev2.ut4_colecciones.u02arraylistymapas.ejercicios.resueltos;

import java.util.ArrayList;

/**
 * OBJETIVO: Lista 1,2,3. Recorre con while y un contador de posicion hasta size.
 *
 * SOLUCIÓN: while permite avanzar posicion manualmente.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E23_ArrayListWhile_Resuelto {

    public static void main(String[] args) {
            ArrayList<Integer> datos = new ArrayList<>();
                    int posicion;
                    datos.add(1);
                    datos.add(2);
                    datos.add(3);
                    posicion = 0;
                    while (posicion < datos.size()) {
                        System.out.println(datos.get(posicion));
                        posicion++;
                    }
        }
}
