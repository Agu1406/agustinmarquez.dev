package ev3.ut6_pooavanzadaestructuras.u05coleccionesestructuras.ejercicios.resueltos;

import java.util.ArrayList;
import java.util.Collections;
import java.util.List;

/**
 * OBJETIVO: Ordena una lista de ciudades alfabeticamente con Collections.sort y despues en
 * orden inverso. Haz lo mismo con una lista de enteros.
 *
 * SOLUCIÓN: Collections.sort ordena de forma natural y Collections.reverse invierte el
 * resultado. Se muestra cada lista tras cada operacion.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E06_OrdenarLista_Resuelto {

    public static void main(String[] args) {
        List<String> ciudades;
        List<Integer> numeros;

        ciudades = new ArrayList<>(List.of("Sevilla", "Madrid", "Bilbao", "Cadiz"));
        numeros = new ArrayList<>(List.of(40, 5, 23, 17));

        Collections.sort(ciudades);
        System.out.println("Ciudades A-Z: " + ciudades);
        Collections.reverse(ciudades);
        System.out.println("Ciudades Z-A: " + ciudades);

        Collections.sort(numeros);
        System.out.println("Numeros ascendente: " + numeros);
        Collections.reverse(numeros);
        System.out.println("Numeros descendente: " + numeros);
    }
}
