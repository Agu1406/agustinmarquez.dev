package ev3.ut9_programacionfuncional.pf.u01lambda.teoria;

import java.util.ArrayList;
import java.util.Comparator;
import java.util.List;
import java.util.function.Function;
import java.util.function.Supplier;

/**
 * Teoria: referencias a metodos (PDF diapos 12).
 *
 * Que es: una forma corta de escribir una lambda cuando el cuerpo solo llama a un metodo
 * o constructor que ya existe. Sintaxis: {@code Clase::metodo}, {@code objeto::metodo} o
 * {@code Clase::new}.
 *
 * Regla practica: si la lambda solo reenvia el parametro a un metodo existente, se puede
 * usar {@code ::}. Si anade logica (concatenar texto, condiciones, etc.), se queda como lambda.
 *
 * Ejemplo en este archivo, en orden:
 * 1. Tipo 1, metodo estatico ({@code Integer::parseInt}).
 * 2. Tipo 2, objeto concreto y escalera for, for-each, forEach y {@code ::}.
 * 3. Tipo 3, instancia generica ({@code String::length}).
 * 4. Tipo 4, constructor ({@code ArrayList::new}).
 * 5. Usos habituales en sort y stream.
 * 6. Cuando NO usar referencia.
 *
 * Guion de clase: cada metodo termina con un comentario de salida esperada por si no se
 * puede ejecutar.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 03/06/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class U04_ReferenciasMetodo {

    public static void main(String[] args) {
        demostrarTipo1MetodoEstatico();
        demostrarTipo2RecorridoDeLista();
        demostrarTipo3InstanciaGenerica();
        demostrarTipo4Constructor();
        demostrarUsosEnSortYStream();
        demostrarCuandoNoUsarReferencia();
    }

    /**
     * TIPO 1: metodo estatico.
     * Lambda simple: texto -> Integer.parseInt(texto)
     * Referencia:    Integer::parseInt
     */
    private static void demostrarTipo1MetodoEstatico() {
        String numeroTexto;
        Integer numeroTradicional;
        Function<String, Integer> convertidorConCondicion;
        Function<String, Integer> convertidorReferencia;

        numeroTexto = "1406";
        convertidorConCondicion = texto -> (texto.length() < 10) ? Integer.parseInt(texto) : null;
        convertidorReferencia = Integer::parseInt;

        System.out.println();
        System.out.println("TIPO 1: metodo estatico (Integer::parseInt)");

        // Tradicional: se llama al metodo estatico parseInt y se usa el Integer resultante.
        numeroTradicional = Integer.parseInt(numeroTexto);
        numeroTradicional += 1406;
        System.out.println("Tradicional (parseInt + suma): " + numeroTradicional);

        // Tradicional con metodo propio: mismo parseInt, pero con nombre reutilizable.
        System.out.println("Tradicional (metodo convertirTextoNumero): " + convertirTextoNumero("2000"));

        // Lambda con condicion: aqui NO se puede usar :: porque hay logica extra (length < 10).
        System.out.println("Lambda con condicion (2000): " + convertidorConCondicion.apply("2000"));
        System.out.println("Lambda con condicion (1500): " + convertidorConCondicion.apply("1500"));

        // Referencia: solo delega en parseInt, sin condiciones. Es el atajo de texto -> Integer.parseInt(texto).
        System.out.println("Referencia (2000): " + convertidorReferencia.apply("2000"));
        System.out.println("Referencia (1500): " + convertidorReferencia.apply("1500"));

        // Salida esperada:
        // TIPO 1: metodo estatico (Integer::parseInt)
        // Tradicional (parseInt + suma): 2812
        // Tradicional (metodo convertirTextoNumero): 2000
        // Lambda con condicion (2000): 2000
        // Lambda con condicion (1500): 1500
        // Referencia (2000): 2000
        // Referencia (1500): 1500
    }

    static Integer convertirTextoNumero(String texto) {
        return Integer.parseInt(texto);
    }

    /** TIPO 2: objeto concreto (System.out::println) y escalera de recorridos. */
    private static void demostrarTipo2RecorridoDeLista() {
        List<String> listaNombres;
        int posicion;

        listaNombres = List.of("Alice", "Bob", "John");

        System.out.println();
        System.out.println("TIPO 2: recorrer lista (for, for-each, forEach, ::)");

        System.out.println("--- for con indice (control total) ---");

        // Enfoque tradicional: controlas el indice, la condicion de parada y el acceso con get().
        for (posicion = 0; posicion < listaNombres.size(); posicion++) {
            System.out.println("Posicion " + posicion + " - nombre: " + listaNombres.get(posicion));
        }

        System.out.println("--- for-each (menos ruido, misma idea) ---");

        // for-each recorre cada elemento sin manejar el indice a mano.
        // La variable nombre es una COPIA de cada String: aunque se reasigne, no modifica la lista
        // (String es inmutable y List.of crea una lista inmutable).
        for (String nombre : listaNombres) {
            System.out.println("Nombre: " + nombre);
        }

        System.out.println("--- forEach con lambda ---");

        // Enfoque funcional: la coleccion aplica una accion por elemento (Consumer).
        // Se pierde control fino del indice a cambio de codigo mas declarativo.
        listaNombres.forEach(nombre -> System.out.println(nombre));

        System.out.println("--- forEach con referencia (maxima simplificacion) ---");

        // System.out::println significa "usa println de este objeto concreto".
        // Equivale a la lambda anterior cuando solo se imprime el parametro tal cual.
        listaNombres.forEach(System.out::println);

        // Salida esperada (resumen):
        // Posicion 0 - nombre: Alice
        // Posicion 1 - nombre: Bob
        // Posicion 2 - nombre: John
        // Nombre: Alice / Nombre: Bob / Nombre: John
        // Alice, Bob, John (lambda)
        // Alice, Bob, John (referencia)
    }

    /** TIPO 3: instancia generica, String::length. */
    private static void demostrarTipo3InstanciaGenerica() {
        Function<String, Integer> conLambda;
        Function<String, Integer> conReferencia;
        String palabra;

        conLambda = texto -> texto.length();
        conReferencia = String::length;
        palabra = "stream";

        System.out.println();
        System.out.println("TIPO 3: instancia generica (String::length)");
        System.out.println("Con lambda:     " + conLambda.apply(palabra));
        System.out.println("Con referencia: " + conReferencia.apply(palabra));

        // Salida esperada:
        // Con lambda:     6
        // Con referencia: 6
    }

    /** TIPO 4: constructor, ArrayList::new. */
    private static void demostrarTipo4Constructor() {
        Supplier<ArrayList<String>> conLambda;
        Supplier<ArrayList<String>> conReferencia;
        ArrayList<String> listaLambda;
        ArrayList<String> listaReferencia;

        conLambda = () -> new ArrayList<>();
        conReferencia = ArrayList::new;
        listaLambda = conLambda.get();
        listaReferencia = conReferencia.get();

        System.out.println();
        System.out.println("TIPO 4: constructor (ArrayList::new)");

        listaLambda.add("creada con lambda");
        listaReferencia.add("creada con ::new");

        System.out.println("Con lambda:     " + listaLambda);
        System.out.println("Con referencia: " + listaReferencia);

        // Salida esperada:
        // Con lambda:     [creada con lambda]
        // Con referencia: [creada con ::new]
    }

    /** Reutiliza los tipos 1 y 3 en sort y stream (se ve tambien en U02_Lambda y en los ejercicios). */
    private static void demostrarUsosEnSortYStream() {
        List<String> palabras;
        List<String> textos;
        List<String> normalizados;
        int suma;

        palabras = new ArrayList<>(List.of("stream", "java", "lambda", "pf"));
        textos = List.of("  hola ", "  mundo ");

        System.out.println();
        System.out.println("USOS HABITUALES: sort y stream");

        palabras.sort(Comparator.comparing(String::length));
        System.out.println("Orden por longitud: " + palabras);

        normalizados = textos.stream()
                .map(String::trim)
                .map(String::toUpperCase)
                .toList();
        System.out.println("Textos normalizados: " + normalizados);

        suma = List.of(1, 2, 3, 4).stream().reduce(0, Integer::sum);
        System.out.println("Suma con Integer::sum: " + suma);

        // Salida esperada:
        // Orden por longitud: [pf, java, stream, lambda]
        // Textos normalizados: [HOLA, MUNDO]
        // Suma con Integer::sum: 10
    }

    /** Contraejemplo: con logica extra la lambda es obligatoria. */
    private static void demostrarCuandoNoUsarReferencia() {
        List<String> nombres;
        Comparator<String> criterioExtra;
        List<String> copia;

        nombres = List.of("Ana", "Luis", "Eva");
        criterioExtra = (primera, segunda) -> (primera.length() + 1) - (segunda.length() + 1);
        copia = new ArrayList<>(nombres);

        System.out.println();
        System.out.println("CUANDO NO USAR :: (quedarse con lambda)");

        nombres.forEach(nombre -> System.out.println(">> " + nombre));

        copia.sort(criterioExtra);
        System.out.println("Orden con logica extra: " + copia);

        // Salida esperada:
        // >> Ana
        // >> Luis
        // >> Eva
        // Orden con logica extra: [Ana, Eva, Luis]
    }
}
