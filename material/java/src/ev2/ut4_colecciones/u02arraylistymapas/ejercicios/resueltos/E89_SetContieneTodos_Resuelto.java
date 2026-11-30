package ev2.ut4_colecciones.u02arraylistymapas.ejercicios.resueltos;

import java.util.HashSet;

/**
 * OBJETIVO: containsAll comprueba si un set incluye todos los de otro.
 *
 * SOLUCIÓN: Util para validar subconjuntos.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E89_SetContieneTodos_Resuelto {

    public static void main(String[] args) {
            HashSet<Integer> grande = new HashSet<>();
                    HashSet<Integer> pequeno = new HashSet<>();
                    grande.add(1);
                    grande.add(2);
                    grande.add(3);
                    pequeno.add(2);
                    pequeno.add(3);
                    System.out.println(grande.containsAll(pequeno));
        }
}
