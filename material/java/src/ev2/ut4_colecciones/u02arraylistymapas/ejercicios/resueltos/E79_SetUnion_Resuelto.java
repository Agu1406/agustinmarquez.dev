package ev2.ut4_colecciones.u02arraylistymapas.ejercicios.resueltos;

import java.util.HashSet;

/**
 * OBJETIVO: Dos HashSet de enteros: union en un tercero con addAll.
 *
 * SOLUCIÓN: addAll incorpora elementos del otro conjunto.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E79_SetUnion_Resuelto {

    public static void main(String[] args) {
            HashSet<Integer> a = new HashSet<>();
                    HashSet<Integer> b = new HashSet<>();
                    HashSet<Integer> union;
                    a.add(1);
                    a.add(2);
                    b.add(2);
                    b.add(3);
                    union = new HashSet<>(a);
                    union.addAll(b);
                    System.out.println(union);
        }
}
