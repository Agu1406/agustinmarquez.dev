package ev2.ut4_colecciones.u02arraylistymapas.ejercicios.resueltos;

import java.util.ArrayList;

/**
 * OBJETIVO: Crea una lista con perro, gato y loro. Pregunta con contains si hay gato y si hay
 * pez.
 *
 * SOLUCIÓN: contains devuelve true solo si el valor coincide exactamente.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E07_ArrayListContains_Resuelto {

    public static void main(String[] args) {
            ArrayList<String> mascotas = new ArrayList<>();
                    mascotas.add("perro");
                    mascotas.add("gato");
                    mascotas.add("loro");
                    System.out.println("Hay gato: " + mascotas.contains("gato"));
                    System.out.println("Hay pez: " + mascotas.contains("pez"));
        }
}
