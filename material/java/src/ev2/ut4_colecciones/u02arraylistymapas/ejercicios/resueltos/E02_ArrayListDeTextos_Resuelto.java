package ev2.ut4_colecciones.u02arraylistymapas.ejercicios.resueltos;

import java.util.ArrayList;

/**
 * OBJETIVO: Crea un ArrayList de String con Madrid, Valencia y Bilbao. Muestralos con un
 * for-each.
 *
 * SOLUCIÓN: add anade cada ciudad. El for-each imprime una por linea.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E02_ArrayListDeTextos_Resuelto {

    public static void main(String[] args) {
            ArrayList<String> ciudades = new ArrayList<>();
                    ciudades.add("Madrid");
                    ciudades.add("Valencia");
                    ciudades.add("Bilbao");
                    for (String ciudad : ciudades) {
                        System.out.println(ciudad);
                    }
        }
}
