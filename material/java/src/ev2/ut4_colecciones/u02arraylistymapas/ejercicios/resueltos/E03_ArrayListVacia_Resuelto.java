package ev2.ut4_colecciones.u02arraylistymapas.ejercicios.resueltos;

import java.util.ArrayList;

/**
 * OBJETIVO: Crea un ArrayList de Integer vacio, comprueba isEmpty y size, anade 5 y vuelve a
 * mostrar size.
 *
 * SOLUCIÓN: Al crear la lista isEmpty es true y size es 0. Tras add(5) size pasa a 1.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E03_ArrayListVacia_Resuelto {

    public static void main(String[] args) {
            ArrayList<Integer> numeros = new ArrayList<>();
                    System.out.println("Vacia: " + numeros.isEmpty());
                    System.out.println("Tamano: " + numeros.size());
                    numeros.add(5);
                    System.out.println("Tamano tras anadir: " + numeros.size());
        }
}
