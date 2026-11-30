package ev2.ut4_colecciones.u02arraylistymapas.ejercicios.resueltos;

import java.util.HashSet;

/**
 * OBJETIVO: HashSet vacio y tras un add.
 *
 * SOLUCIÓN: isEmpty refleja si hay elementos.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E84_SetIsEmpty_Resuelto {

    public static void main(String[] args) {
            HashSet<String> tags = new HashSet<>();
                    System.out.println(tags.isEmpty());
                    tags.add("java");
                    System.out.println(tags.isEmpty());
        }
}
