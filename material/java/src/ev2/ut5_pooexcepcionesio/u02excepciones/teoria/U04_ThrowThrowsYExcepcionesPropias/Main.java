package ev2.ut5_pooexcepcionesio.u02excepciones.teoria.U04_ThrowThrowsYExcepcionesPropias;

/**
 * Teoria: {@code throw}, {@code throws} y excepciones propias.
 *
 * OBJETIVO: lanzar excepciones cuando una regla de negocio no se cumple y declarar metodos
 * que pueden fallar con {@code throws}.
 *
 * Unchecked ({@link RuntimeException} y subclases, por ejemplo
 * {@link IllegalArgumentException}): no obligan a {@code throws} ni a capturar.
 *
 * Checked (extienden {@link Exception} pero no {@code RuntimeException}): el compilador exige
 * {@code try-catch} o {@code throws} en la cabecera del metodo.
 *
 * Indice: {@link U01_Excepciones}. Anterior: {@link U03_TryCatchFinally}.
 * Siguiente: {@link U05_ExcepcionesYPooDemo}.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 06/09/2026
 * @see U03_TryCatchFinally
 * @see U05_ExcepcionesYPooDemo
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class Main {
    public static void main(String[] args) {
        System.out.println("=== THROW, THROWS Y EXCEPCIONES PROPIAS ===\n");

        ejemploThrowUnchecked(150);
        ejemploThrowUnchecked(-5);
        System.out.println();

        ejemploThrowsChecked(25);
        ejemploThrowsChecked(-3);
        System.out.println();

        ejemploDivisionConReglas(150, 3);
        ejemploDivisionConReglas(50, 2);
    }

    private static void ejemploThrowUnchecked(int descuento) {
        System.out.println("1) THROW unchecked (IllegalArgumentException)");
        System.out.println("   Descuento: " + descuento);
        try {
            validarDescuento(descuento);
            System.out.println("   Descuento aceptado.");
        } catch (IllegalArgumentException e) {
            System.out.println("   Error: " + e.getMessage());
        }
    }

    private static void validarDescuento(int descuento) {
        if (descuento < 0 || descuento > 100) {
            throw new IllegalArgumentException("El descuento debe estar entre 0 y 100.");
        }
    }

    private static void ejemploThrowsChecked(int edad) {
        System.out.println("2) THROWS checked (excepcion propia EdadInvalidaException)");
        System.out.println("   Edad: " + edad);
        try {
            validarEdad(edad);
            System.out.println("   Edad valida.");
        } catch (EdadInvalidaException e) {
            System.out.println("   Error: " + e.getMessage());
        }
    }

    private static void validarEdad(int edad) throws EdadInvalidaException {
        if (edad < 0 || edad > 120) {
            throw new EdadInvalidaException("Edad fuera de rango (0-120).");
        }
    }

    private static void ejemploDivisionConReglas(int dividendo, int divisor) {
        double resultado;

        System.out.println("3) Varias reglas con throw (como E11)");
        System.out.println("   Operacion: " + dividendo + " / " + divisor);
        try {
            resultado = dividirConReglas(dividendo, divisor);
            System.out.println("   Resultado: " + resultado);
        } catch (IllegalArgumentException e) {
            System.out.println("   Error de validacion: " + e.getMessage());
        } finally {
            System.out.println("   finally: fin del ejemplo.");
        }
    }

    private static double dividirConReglas(int dividendo, int divisor) {
        if (divisor == 0) {
            throw new IllegalArgumentException("El divisor no puede ser cero.");
        }
        if (dividendo <= 0) {
            throw new IllegalArgumentException("El dividendo debe ser positivo.");
        }
        if (dividendo <= 100) {
            throw new IllegalArgumentException("El dividendo debe ser mayor que 100.");
        }
        return (double) dividendo / divisor;
    }

    /** Excepcion propia COMPROBADA: extiende Exception. */
    static class EdadInvalidaException extends Exception {

        public EdadInvalidaException(String mensaje) {
            super(mensaje);
        }
    }
}
