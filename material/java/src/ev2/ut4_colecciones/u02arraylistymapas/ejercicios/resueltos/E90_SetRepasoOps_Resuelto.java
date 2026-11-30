package ev2.ut4_colecciones.u02arraylistymapas.ejercicios.resueltos;

import java.util.ArrayList;
import java.util.HashSet;

/**
 * OBJETIVO: Lista con duplicados: imprime size lista, crea set, union con otro set.
 *
 * SOLUCIÓN: Repaso addAll y deduplicacion.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E90_SetRepasoOps_Resuelto {

    public static void main(String[] args) {
            ArrayList<String> lista = new ArrayList<>();
                    HashSet<String> unicos;
                    HashSet<String> extra;
                    lista.add("a");
                    lista.add("a");
                    lista.add("b");
                    unicos = new HashSet<>(lista);
                    extra = new HashSet<>();
                    extra.add("b");
                    extra.add("c");
                    unicos.addAll(extra);
                    System.out.println(unicos);
        }
}
