package ev2.ut4_colecciones.u02arraylistymapas.ejercicios.resueltos;

import java.util.HashSet;

/**
 * OBJETIVO: Interseccion de dos HashSet con retainAll.
 *
 * SOLUCIÓN: retainAll deja solo comunes.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E81_SetInterseccion_Resuelto {

    public static void main(String[] args) {
            HashSet<Integer> a = new HashSet<>();
                    HashSet<Integer> b = new HashSet<>();
                    a.add(1);
                    a.add(2);
                    a.add(3);
                    b.add(2);
                    b.add(3);
                    b.add(4);
                    a.retainAll(b);
                    System.out.println(a);
        }
}
