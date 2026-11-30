package ev2.ut4_colecciones.u02arraylistymapas.ejercicios.resueltos;

import java.util.HashSet;

/**
 * OBJETIVO: Convierte HashSet a array con toArray(new String[0]).
 *
 * SOLUCIÓN: toArray devuelve array con elementos del set.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E86_SetToArray_Resuelto {

    public static void main(String[] args) {
            HashSet<String> colores = new HashSet<>();
                    String[] array;
                    colores.add("rojo");
                    colores.add("azul");
                    array = colores.toArray(new String[0]);
                    System.out.println(array.length);
        }
}
