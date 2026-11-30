package ev2.ut4_colecciones.u02arraylistymapas.ejercicios.resueltos;

import java.util.HashSet;

/**
 * OBJETIVO: removeAll quita de A los elementos que estan en B.
 *
 * SOLUCIÓN: Diferencia de conjuntos en A.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E82_SetDiferencia_Resuelto {

    public static void main(String[] args) {
            HashSet<Integer> a = new HashSet<>();
                    HashSet<Integer> b = new HashSet<>();
                    a.add(1);
                    a.add(2);
                    a.add(3);
                    b.add(2);
                    b.add(9);
                    a.removeAll(b);
                    System.out.println(a);
        }
}
