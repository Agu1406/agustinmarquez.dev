package ev2.ut4_colecciones.u02arraylistymapas.ejercicios.resueltos;

import java.util.ArrayList;
import java.util.HashSet;

/**
 * OBJETIVO: Lista con duplicados: crea HashSet desde ella para quedar unicos.
 *
 * SOLUCIÓN: Constructor HashSet(Collection) copia sin repetir.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E76_HashSetDesdeLista_Resuelto {

    public static void main(String[] args) {
            ArrayList<String> lista = new ArrayList<>();
                    HashSet<String> unicos;
                    lista.add("rojo");
                    lista.add("azul");
                    lista.add("rojo");
                    unicos = new HashSet<>(lista);
                    System.out.println(unicos);
        }
}
