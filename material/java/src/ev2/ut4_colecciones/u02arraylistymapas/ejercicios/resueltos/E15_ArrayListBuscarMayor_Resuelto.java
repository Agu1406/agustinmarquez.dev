package ev2.ut4_colecciones.u02arraylistymapas.ejercicios.resueltos;

import java.util.ArrayList;

/**
 * OBJETIVO: Calcula el maximo de la lista 12, 7, 30, 4 y 18 con una funcion buscarMayor.
 *
 * SOLUCIÓN: buscarMayor empieza en el primer elemento y se queda con el mayor del resto. El
 * maximo es 30.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E15_ArrayListBuscarMayor_Resuelto {

    public static void main(String[] args) {
            ArrayList<Integer> lista = new ArrayList<>();
            int mayor;

            lista.add(12);
            lista.add(7);
            lista.add(30);
            lista.add(4);
            lista.add(18);

            mayor = buscarMayor(lista);
            System.out.println("El mayor valor es: " + mayor);
        }

        public static int buscarMayor(ArrayList<Integer> lista) {
            int mayor = lista.get(0);
            for (int n : lista) {
                if (n > mayor) {
                    mayor = n;
                }
            }
            return mayor;
        }
}
