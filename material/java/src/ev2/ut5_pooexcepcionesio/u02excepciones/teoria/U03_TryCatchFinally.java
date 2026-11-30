package ev2.ut5_pooexcepcionesio.u02excepciones.teoria;

import java.util.Scanner;

/**
 * Teoria: {@code try}, {@code catch} y {@code finally} en Java.
 *
 * OBJETIVO: capturar errores en tiempo de ejecucion sin detener todo el programa y ejecutar
 * codigo de limpieza con {@code finally}. Con varios {@code catch}, el orden va de lo mas
 * concreto a lo mas general. La entrada por teclado sigue el estilo de UT3 ({@code Scanner}
 * mas {@code parseInt}).
 *
 * Indice: {@link U01_Excepciones}. Anterior: {@link U02_ExcepcionesConceptos}.
 * Siguiente: {@link U04_ThrowThrowsYExcepcionesPropias}.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 06/09/2026
 * @see U02_ExcepcionesConceptos
 * @see U04_ThrowThrowsYExcepcionesPropias
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class U03_TryCatchFinally {

    public static void main(String[] args) {
        System.out.println("=== TRY - CATCH - FINALLY ===\n");

        ejemploBasico();
        System.out.println();

        ejemploMultiplesCatch("20", "0");
        ejemploMultiplesCatch("hola", "5");
        System.out.println();

        ejemploFinally();
        System.out.println();

        ejemploCatchGenerico();
        System.out.println();

        ejemploScanner();
    }

    private static void ejemploBasico() {
        int resultado;

        System.out.println("1) TRY-CATCH BASICO (division entre cero)");
        try {
            resultado = 10 / 0;
            System.out.println("Resultado: " + resultado);
        } catch (ArithmeticException e) {
            System.out.println("Error: no se puede dividir entre cero.");
        }
    }

    private static void ejemploMultiplesCatch(String textoNumero, String textoDivisor) {
        int numero;
        int divisor;
        int resultado;

        System.out.println("2) VARIOS CATCH con entradas: " + textoNumero + " y " + textoDivisor);
        /*
         * Java entra en el primer catch que coincida.
         * Orden: de mas concreto a mas general.
         */
        try {
            numero = Integer.parseInt(textoNumero);
            divisor = Integer.parseInt(textoDivisor);
            resultado = numero / divisor;
            System.out.println("Resultado: " + resultado);
        } catch (NumberFormatException e) {
            System.out.println("Error: debes escribir numeros validos.");
        } catch (ArithmeticException e) {
            System.out.println("Error: no se puede dividir entre cero.");
        }
    }

    private static void ejemploFinally() {
        int valor;

        System.out.println("3) FINALLY (siempre se ejecuta)");
        try {
            System.out.println("Dentro del try.");
            valor = 5 / 0;
            System.out.println(valor);
        } catch (ArithmeticException e) {
            System.out.println("Se capturo: " + e.getClass().getSimpleName());
        } finally {
            System.out.println("finally: bloque de limpieza o cierre de operacion.");
        }
    }

    private static void ejemploCatchGenerico() {
        System.out.println("4) CATCH GENERICO (Exception), util al empezar (ejercicios E01 a E04)");
        try {
            Integer.parseInt("xyz");
        } catch (Exception e) {
            System.out.println("Error controlado: " + e.getClass().getSimpleName()
                    + " -> " + e.getMessage());
        }
    }

    private static void ejemploScanner() {
        Scanner teclado = new Scanner(System.in);
        String linea;
        int numero;

        System.out.println("5) SCANNER + parseInt (estilo UT3)");
        System.out.print("Escribe un entero --> ");
        linea = teclado.nextLine().trim();
        try {
            numero = Integer.parseInt(linea);
            System.out.println("Numero leido: " + numero);
        } catch (NumberFormatException e) {
            System.out.println("No es un entero valido: \"" + linea + "\"");
        } finally {
            System.out.println("finally: fin de la lectura.");
        }
    }
}
