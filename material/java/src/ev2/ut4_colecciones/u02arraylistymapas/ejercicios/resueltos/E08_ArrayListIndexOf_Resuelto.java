package ev2.ut4_colecciones.u02arraylistymapas.ejercicios.resueltos;

import java.util.ArrayList;

/**
 * OBJETIVO: Con la lista rojo, azul, verde, azul muestra indexOf de azul y lastIndexOf de azul.
 *
 * SOLUCIÓN: indexOf devuelve la primera posicion. lastIndexOf la ultima aparicion.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E08_ArrayListIndexOf_Resuelto {

    public static void main(String[] args) {
            ArrayList<String> colores = new ArrayList<>();
                    colores.add("rojo");
                    colores.add("azul");
                    colores.add("verde");
                    colores.add("azul");
                    System.out.println("Primera azul: " + colores.indexOf("azul"));
                    System.out.println("Ultima azul: " + colores.lastIndexOf("azul"));
        }
}
