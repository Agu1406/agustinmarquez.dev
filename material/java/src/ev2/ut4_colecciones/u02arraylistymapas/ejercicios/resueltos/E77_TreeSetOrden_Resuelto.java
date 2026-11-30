package ev2.ut4_colecciones.u02arraylistymapas.ejercicios.resueltos;

import java.util.TreeSet;

/**
 * OBJETIVO: TreeSet con 5,2,8 muestra orden natural.
 *
 * SOLUCIÓN: TreeSet ordena al insertar.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E77_TreeSetOrden_Resuelto {

    public static void main(String[] args) {
            TreeSet<Integer> ordenado = new TreeSet<>();
                    ordenado.add(5);
                    ordenado.add(2);
                    ordenado.add(8);
                    System.out.println(ordenado);
        }
}
