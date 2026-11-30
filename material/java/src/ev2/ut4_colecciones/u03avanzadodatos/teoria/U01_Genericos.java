package ev2.ut4_colecciones.u03avanzadodatos.teoria;

import java.util.ArrayList;
import java.util.List;
import java.util.Scanner;

/**
 * Teoria: genericos basicos en Java.
 *
 * Objetivo: escribir clases y metodos que funcionen con varios tipos sin duplicar
 * codigo y sin casteos, dejando que el compilador detecte los errores de tipo.
 *
 * Ideas clave:
 *   - Un parametro de tipo se escribe entre {@code < >} (por convencion T, A, B, E).
 *   - Los genericos solo trabajan con objetos: usa {@code Integer} en lugar de {@code int}.
 *   - {@code <T extends Comparable<T>>} limita el tipo a los que se pueden comparar.
 *   - El comodin {@code ? extends Number} acepta listas de cualquier subtipo de Number.
 *
 * Practica en {@code ejercicios/pendientes} y {@code ejercicios/resueltos}, del E01 al E10.
 * La siguiente teoria es {@link U02_PatternMatcher}.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class U01_Genericos {

    /*
     * Clase generica: T es un tipo que se decide al crear el objeto.
     * Caja<String> guarda String; Caja<Integer> guarda Integer.
     */
    static class Caja<T> {
        private T contenido;

        public void guardar(T contenido) {
            this.contenido = contenido;
        }

        public T obtener() {
            return contenido;
        }
    }

    /*
     * Dos parametros de tipo: cada uno puede ser distinto.
     */
    static class Par<A, B> {
        private final A primero;
        private final B segundo;

        public Par(A primero, B segundo) {
            this.primero = primero;
            this.segundo = segundo;
        }

        public A getPrimero() {
            return primero;
        }

        public B getSegundo() {
            return segundo;
        }
    }

    /*
     * Metodo generico: el <T> va antes del tipo de retorno.
     * Sirve para cualquier lista sin escribir un metodo por tipo.
     */
    static <T> void mostrarLista(List<T> lista) {
        int posicion;

        for (posicion = 0; posicion < lista.size(); posicion++) {
            System.out.println("  " + posicion + ": " + lista.get(posicion));
        }
    }

    /*
     * Tipo acotado: T debe implementar Comparable<T> para poder usar compareTo.
     */
    static <T extends Comparable<T>> T mayor(T primero, T segundo) {
        T resultado;

        if (primero.compareTo(segundo) >= 0) {
            resultado = primero;
        } else {
            resultado = segundo;
        }
        return resultado;
    }

    /*
     * Comodin: acepta List<Integer>, List<Double>... (cualquier subtipo de Number).
     * Con comodin se puede leer, pero no anadir elementos a la lista.
     */
    static double sumar(List<? extends Number> lista) {
        double suma = 0;

        for (Number numero : lista) {
            suma += numero.doubleValue();
        }
        return suma;
    }

    private static void demoClaseGenerica(Scanner teclado) {
        Caja<String> cajaNombre = new Caja<>();
        Caja<Integer> cajaEdad = new Caja<>();
        Par<String, Integer> alumno;
        String nombre;
        int edad;

        System.out.println("\n--- Clase generica: Caja<T> y Par<A, B> ---");
        System.out.print("Nombre: ");
        nombre = teclado.nextLine();
        System.out.print("Edad: ");
        edad = Integer.parseInt(teclado.nextLine());

        cajaNombre.guardar(nombre);
        cajaEdad.guardar(edad);
        alumno = new Par<>(cajaNombre.obtener(), cajaEdad.obtener());

        System.out.println("Caja<String>: " + cajaNombre.obtener());
        System.out.println("Caja<Integer>: " + cajaEdad.obtener());
        System.out.println("Par: " + alumno.getPrimero() + " tiene " + alumno.getSegundo() + " anios");
    }

    private static void demoColeccionTipada() {
        ArrayList<String> frutas = new ArrayList<>();
        String primera;

        System.out.println("\n--- Coleccion tipada: ArrayList<String> ---");
        frutas.add("manzana");
        frutas.add("pera");

        /*
         * frutas.add(5); no compila: el compilador avisa antes de ejecutar.
         * Sin genericos (ArrayList sin <>) haria falta un casteo y fallaria en ejecucion.
         */
        primera = frutas.get(0);
        System.out.println("Primera fruta: " + primera);
    }

    private static void demoMetodosGenericos() {
        List<Integer> numeros = new ArrayList<>();
        List<String> nombres = new ArrayList<>();
        List<Double> decimales = new ArrayList<>();

        System.out.println("\n--- Metodos genericos ---");
        numeros.add(7);
        numeros.add(3);
        nombres.add("Ana");
        nombres.add("Luis");
        decimales.add(1.5);
        decimales.add(2.25);

        System.out.println("Lista de enteros:");
        mostrarLista(numeros);
        System.out.println("Lista de nombres:");
        mostrarLista(nombres);

        System.out.println("Mayor de 7 y 3: " + mayor(7, 3));
        System.out.println("Mayor de Ana y Luis: " + mayor("Ana", "Luis"));

        System.out.println("Suma de enteros: " + sumar(numeros));
        System.out.println("Suma de decimales: " + sumar(decimales));
    }

    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);

        demoClaseGenerica(teclado);
        demoColeccionTipada();
        demoMetodosGenericos();
    }
}
