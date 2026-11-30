package ev2.ut4_colecciones.u02arraylistymapas.ejercicios.resueltos;

import java.util.LinkedList;

/**
 * OBJETIVO: LinkedList de ciudades con add al final y muestra size.
 *
 * SOLUCIÓN: Misma API que ArrayList para add.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E91_LinkedListBasico_Resuelto {

    public static void main(String[] args) {
            LinkedList<String> ciudades = new LinkedList<>();
                    ciudades.add("Madrid");
                    ciudades.add("Barcelona");
                    System.out.println(ciudades.size());
        }
}
