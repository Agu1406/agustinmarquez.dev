package ev2.ut4_colecciones.u02arraylistymapas.ejercicios.resueltos;

import java.util.HashSet;

/**
 * OBJETIVO: Dos sets con mismos elementos: equals entre conjuntos.
 *
 * SOLUCIÓN: equals ignora orden e instancia si contenido igual.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E83_SetEquals_Resuelto {

    public static void main(String[] args) {
            HashSet<String> uno = new HashSet<>();
                    HashSet<String> dos = new HashSet<>();
                    uno.add("a");
                    uno.add("b");
                    dos.add("b");
                    dos.add("a");
                    System.out.println(uno.equals(dos));
        }
}
