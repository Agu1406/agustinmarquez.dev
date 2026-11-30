package ev2.ut4_colecciones.u02arraylistymapas.ejercicios.resueltos;

import java.util.ArrayList;

/**
 * OBJETIVO: Lista 14,7,23,5. Recorre y muestra el menor valor.
 *
 * SOLUCIÓN: Inicializa menor con el primero y compara con el resto.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E24_ArrayListBuscarMenor_Resuelto {

    public static void main(String[] args) {
            ArrayList<Integer> valores = new ArrayList<>();
                    int posicion;
                    int menor;
                    valores.add(14);
                    valores.add(7);
                    valores.add(23);
                    valores.add(5);
                    menor = valores.get(0);
                    for (posicion = 1; posicion < valores.size(); posicion++) {
                        if (valores.get(posicion) < menor) {
                            menor = valores.get(posicion);
                        }
                    }
                    System.out.println("Menor: " + menor);
        }
}
