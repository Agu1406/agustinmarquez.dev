package ev2.ut4_colecciones.u02arraylistymapas.ejercicios.resueltos;

import java.util.ArrayList;

/**
 * OBJETIVO: Busca texto en ArrayList con contains y muestra indice con indexOf.
 *
 * SOLUCIÓN: Operaciones de busqueda combinadas.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E113_RepasoBuscarEnLista_Resuelto {

    public static void main(String[] args) {
            ArrayList<String> tags = new ArrayList<>();
                    tags.add("java");
                    tags.add("spring");
                    tags.add("sql");
                    System.out.println(tags.contains("spring"));
                    System.out.println(tags.indexOf("spring"));
        }
}
