package ev2.ut4_colecciones.u02arraylistymapas.ejercicios.resueltos;

import java.util.ArrayList;

/**
 * OBJETIVO: Suma los enteros 3, 8, 2 y 7 de un ArrayList.
 *
 * SOLUCIÓN: Un acumulador recorre la lista y suma cada elemento.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/agustinmarquez.dev">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E14_ArrayListSumarElementos_Resuelto {

    public static void main(String[] args) {
            ArrayList<Integer> numeros;
            int suma;
            numeros = new ArrayList<>();
            suma = 0;

            numeros.add(3);
            numeros.add(8);
            numeros.add(2);
            numeros.add(7);

            for (int n : numeros) {
                suma += n;
            }

            System.out.println("Suma total: " + suma);
        }
}
