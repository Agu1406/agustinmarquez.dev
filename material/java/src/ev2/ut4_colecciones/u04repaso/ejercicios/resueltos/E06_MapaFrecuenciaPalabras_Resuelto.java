package ev2.ut4_colecciones.u04repaso.ejercicios.resueltos;

import java.util.Map;
import java.util.Scanner;
import java.util.TreeMap;

/**
 * OBJETIVO:Lee una frase por teclado, separala en palabras y cuenta cuantas veces aparece cada
 * una con un mapa. Muestra el resultado ordenado alfabeticamente por palabra.
 *
 * SOLUCIÓN:split con \s+ separa por espacios. getOrDefault devuelve 0 si la palabra es nueva y
 * put guarda el contador aumentado. TreeMap mantiene las claves ordenadas al recorrerlo.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/agustinmarquez.dev">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E06_MapaFrecuenciaPalabras_Resuelto {
    public static void main(String[] args) {
        Scanner teclado;
        TreeMap<String, Integer> frecuencias;
        teclado = new Scanner(System.in);
        frecuencias = new TreeMap<>();
        String frase;
        String[] palabras;
        int posicion;

        System.out.print("Frase: ");
        frase = teclado.nextLine().trim().toLowerCase();
        palabras = frase.split("\\s+");

        for (posicion = 0; posicion < palabras.length; posicion++) {
            frecuencias.put(palabras[posicion], frecuencias.getOrDefault(palabras[posicion], 0) + 1);
        }

        for (Map.Entry<String, Integer> entrada : frecuencias.entrySet()) {
            System.out.println(entrada.getKey() + ": " + entrada.getValue());
        }
    }
}
