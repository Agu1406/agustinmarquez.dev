package ev2.ut5_pooexcepcionesio.u02excepciones.ejercicios.resueltos;

/**
 * OBJETIVO: Crea una excepcion propia comprobada (extiende {@code Exception}) y un metodo
 * {@code validarEdad(int)} con {@code throws}. En el {@code main}, llama al metodo dentro de
 * {@code try-catch} con una edad valida y otra invalida. Teoria:
 * {@code U04_ThrowThrowsYExcepcionesPropias}.
 *
 * SOLUCIÓN: Las excepciones comprobadas obligan a declarar {@code throws} o a capturar.
 * {@code EdadInvalidaException} lleva el mensaje hasta el {@code catch} mediante
 * {@code getMessage()}.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 06/09/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E13_ThrowsChecked_Resuelto {

    static class EdadInvalidaException extends Exception {
        public EdadInvalidaException(String mensaje) {
            super(mensaje);
        }
    }

    public static void validarEdad(int edad) throws EdadInvalidaException {
        if (edad < 0 || edad > 120) {
            throw new EdadInvalidaException("Edad fuera de rango (0-120): " + edad);
        }
    }

    public static void main(String[] args) {
        probar(25);
        probar(-1);
    }

    private static void probar(int edad) {
        try {
            validarEdad(edad);
            System.out.println("Edad " + edad + " valida.");
        } catch (EdadInvalidaException e) {
            System.out.println("Error: " + e.getMessage());
        }
    }
}
