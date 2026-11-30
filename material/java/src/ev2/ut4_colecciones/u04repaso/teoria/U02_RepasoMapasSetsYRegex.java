package ev2.ut4_colecciones.u04repaso.teoria;

import java.util.HashMap;
import java.util.HashSet;
import java.util.List;
import java.util.Map;
import java.util.Scanner;
import java.util.TreeMap;
import java.util.TreeSet;
import java.util.regex.Matcher;
import java.util.regex.Pattern;

/**
 * Teoria: repaso de mapas, conjuntos, genericos y regex de la UT4.
 *
 * Objetivo: combinar las colecciones que no son listas con los genericos y las
 * expresiones regulares de u03.
 *
 * Resumen:
 *   - {@code HashMap<K, V>}: pares clave-valor, sin orden; {@code TreeMap} ordena por clave.
 *   - {@code HashSet<E>}: sin duplicados; {@code add} devuelve false si ya estaba.
 *   - {@code TreeSet<E>}: sin duplicados y ordenado.
 *   - Un metodo generico con {@code T extends Comparable<T>} sirve para cualquier lista comparable.
 *   - {@code Pattern} y {@code Matcher} validan y extraen texto antes de guardarlo en una coleccion.
 *
 * Practica en {@code ejercicios/pendientes} y {@code ejercicios/resueltos}, del E01 al E10.
 * Antes: {@link U01_RepasoArraysYListas}.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class U02_RepasoMapasSetsYRegex {

    static <T extends Comparable<T>> T maximo(List<T> lista) {
        T mayor = lista.get(0);

        for (T elemento : lista) {
            if (elemento.compareTo(mayor) > 0) {
                mayor = elemento;
            }
        }
        return mayor;
    }

    private static void demoMapa() {
        HashMap<String, Integer> stock = new HashMap<>();
        String producto = "tornillos";

        System.out.println("--- HashMap: producto -> unidades ---");
        stock.put("tornillos", 40);
        stock.put("clavos", 25);
        stock.put("tornillos", 55);

        System.out.println("Unidades de " + producto + ": " + stock.get(producto));
        System.out.println("Existe 'bisagras'? " + stock.containsKey("bisagras"));
        System.out.println("Valor por defecto: " + stock.getOrDefault("bisagras", 0));
        for (Map.Entry<String, Integer> entrada : stock.entrySet()) {
            System.out.println(entrada.getKey() + " -> " + entrada.getValue());
        }
    }

    private static void demoFrecuencias(Scanner teclado) {
        TreeMap<String, Integer> frecuencias = new TreeMap<>();
        String frase;
        String[] palabras;
        int posicion;

        System.out.println("\n--- Contar palabras con TreeMap ---");
        System.out.print("Escribe una frase: ");
        frase = teclado.nextLine().trim().toLowerCase();
        palabras = frase.split("\\s+");

        for (posicion = 0; posicion < palabras.length; posicion++) {
            frecuencias.put(palabras[posicion], frecuencias.getOrDefault(palabras[posicion], 0) + 1);
        }
        System.out.println(frecuencias);
    }

    private static void demoSets() {
        HashSet<Integer> conjunto = new HashSet<>();
        TreeSet<Integer> ordenado;
        int[] datos = {5, 3, 5, 1, 3, 9};
        int indice;
        int repetidos = 0;

        System.out.println("\n--- Set: sin duplicados ---");
        for (indice = 0; indice < datos.length; indice++) {
            if (!conjunto.add(datos[indice])) {
                repetidos++;
            }
        }
        ordenado = new TreeSet<>(conjunto);
        System.out.println("Unicos ordenados: " + ordenado + " (repetidos: " + repetidos + ")");
    }

    private static void demoGenericosYRegex() {
        Pattern patronMatricula = Pattern.compile("\\d{4}[BCDFGHJKLMNPRSTVWXYZ]{3}");
        Matcher comprobador;
        List<Integer> numeros = List.of(14, 3, 27, 9);
        String[] matriculas = {"1234BCD", "12BCD", "9876XYZ"};
        int posicion;

        System.out.println("\n--- Genericos y regex juntos ---");
        System.out.println("Maximo de la lista: " + maximo(numeros));
        for (posicion = 0; posicion < matriculas.length; posicion++) {
            comprobador = patronMatricula.matcher(matriculas[posicion]);
            System.out.println(matriculas[posicion] + " valida? " + comprobador.matches());
        }
    }

    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);

        demoMapa();
        demoFrecuencias(teclado);
        demoSets();
        demoGenericosYRegex();
    }
}
