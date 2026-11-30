package ev2.ut4_colecciones.u02arraylistymapas.ejercicios.resueltos;

import java.util.ArrayList;

/**
 * OBJETIVO: Lista notas 6,8,5,9. Calcula la media como double.
 *
 * SOLUCIÓN: Suma con for y divide entre size().
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E27_ArrayListMedia_Resuelto {

    public static void main(String[] args) {
            ArrayList<Integer> notas = new ArrayList<>();
                    int posicion;
                    int suma;
                    double media;
                    notas.add(6);
                    notas.add(8);
                    notas.add(5);
                    notas.add(9);
                    suma = 0;
                    for (posicion = 0; posicion < notas.size(); posicion++) {
                        suma += notas.get(posicion);
                    }
                    media = (double) suma / notas.size();
                    System.out.println("Media: " + media);
        }
}
