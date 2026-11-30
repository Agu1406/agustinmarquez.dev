package ev2.ut4_colecciones.u02arraylistymapas.ejercicios.resueltos;

import java.util.ArrayList;

/**
 * OBJETIVO: Lista con A, B y C. Sustituye la posicion 1 por Z con set y muestra la lista con
 * for por indice.
 *
 * SOLUCIÓN: set reemplaza sin cambiar size. El for muestra A, Z y C.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E09_ArrayListSet_Resuelto {

    public static void main(String[] args) {
            ArrayList<String> letras = new ArrayList<>();
                    int posicion;
                    letras.add("A");
                    letras.add("B");
                    letras.add("C");
                    letras.set(1, "Z");
                    for (posicion = 0; posicion < letras.size(); posicion++) {
                        System.out.println(letras.get(posicion));
                    }
        }
}
