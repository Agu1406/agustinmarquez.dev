package ev2.ut4_colecciones.u02arraylistymapas.ejercicios.resueltos;

import java.util.ArrayList;

/**
 * OBJETIVO: Lista -2,4,0,7,-1. Cuenta cuantos valores son mayores que cero.
 *
 * SOLUCIÓN: Un contador sube solo cuando get devuelve un positivo.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E25_ArrayListContarPositivos_Resuelto {

    public static void main(String[] args) {
            ArrayList<Integer> nums = new ArrayList<>();
                    int posicion;
                    int contador;
                    nums.add(-2);
                    nums.add(4);
                    nums.add(0);
                    nums.add(7);
                    nums.add(-1);
                    contador = 0;
                    for (posicion = 0; posicion < nums.size(); posicion++) {
                        if (nums.get(posicion) > 0) {
                            contador++;
                        }
                    }
                    System.out.println("Positivos: " + contador);
        }
}
