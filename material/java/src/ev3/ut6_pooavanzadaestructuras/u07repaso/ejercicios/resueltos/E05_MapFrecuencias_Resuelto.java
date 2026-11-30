package ev3.ut6_pooavanzadaestructuras.u07repaso.ejercicios.resueltos;

import java.util.HashMap;
import java.util.Map;

/**
 * OBJETIVO: Map palabra->frecuencia con tres palabras repetidas.
 *
 * SOLUCIÓN: Map cuenta apariciones.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>

 */
public class E05_MapFrecuencias_Resuelto {

    public static void main(String[] args) {
        Map<String, Integer> freq;
        String[] palabras;
        int indice;
        String palabra;
        int cuenta;

        freq = new HashMap<>();
        palabras = new String[] { "sol", "sol", "mar", "sol" };
        for (indice = 0; indice < palabras.length; indice++) {
            palabra = palabras[indice];
            cuenta = freq.getOrDefault(palabra, 0);
            freq.put(palabra, cuenta + 1);
        }
        System.out.println(freq);
    }
}
