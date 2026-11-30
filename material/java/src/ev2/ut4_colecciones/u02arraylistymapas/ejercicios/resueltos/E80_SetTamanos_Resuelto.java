package ev2.ut4_colecciones.u02arraylistymapas.ejercicios.resueltos;

import java.util.ArrayList;
import java.util.HashSet;

/**
 * OBJETIVO: Compara size de lista con duplicados y HashSet creado desde ella.
 *
 * SOLUCIÓN: El set tiene menos o igual elementos.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E80_SetTamanos_Resuelto {

    public static void main(String[] args) {
            ArrayList<Integer> lista = new ArrayList<>();
                    HashSet<Integer> unicos;
                    lista.add(1);
                    lista.add(1);
                    lista.add(2);
                    unicos = new HashSet<>(lista);
                    System.out.println("lista=" + lista.size() + " set=" + unicos.size());
        }
}
