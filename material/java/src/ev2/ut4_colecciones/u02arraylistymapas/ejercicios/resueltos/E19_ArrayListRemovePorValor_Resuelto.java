package ev2.ut4_colecciones.u02arraylistymapas.ejercicios.resueltos;

import java.util.ArrayList;

/**
 * OBJETIVO: Lista 1,2,3,2. Elimina el primer 2 con remove(Integer) y muestra la lista.
 *
 * SOLUCIÓN: remove con objeto quita la primera coincidencia. Quedan 1, 3 y 2.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E19_ArrayListRemovePorValor_Resuelto {

    public static void main(String[] args) {
            ArrayList<Integer> datos = new ArrayList<>();
                    datos.add(1);
                    datos.add(2);
                    datos.add(3);
                    datos.add(2);
                    datos.remove(Integer.valueOf(2));
                    System.out.println(datos);
        }
}
