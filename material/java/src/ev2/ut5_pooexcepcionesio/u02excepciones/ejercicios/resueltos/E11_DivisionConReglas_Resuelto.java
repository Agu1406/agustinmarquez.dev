package ev2.ut5_pooexcepcionesio.u02excepciones.ejercicios.resueltos;

/**
 * OBJETIVO: Disena un programa que divide dos numeros con un metodo
 * {@code dividirConReglas(int, int)} que lance {@code IllegalArgumentException} si el segundo
 * numero es cero, si el primero es cero o negativo, o si el primero no es mayor que 100. En el
 * {@code main}, llama al metodo dentro de {@code try-catch} ({@code IllegalArgumentException}
 * y {@code Exception}) y anade un {@code finally} con un mensaje de cierre.
 *
 * SOLUCIÓN: Cada regla se comprueba con un {@code if} y un
 * {@code throw new IllegalArgumentException(mensaje)}. El {@code main} captura primero la
 * excepcion concreta y despues la general; el {@code finally} avisa de que el programa
 * termina.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 29/05/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E11_DivisionConReglas_Resuelto {

    public static double dividirConReglas(int primerNumero, int segundoNumero) {
        if (segundoNumero == 0) {
            throw new IllegalArgumentException("El segundo numero no puede ser cero.");
        }
        if (primerNumero <= 0) {
            throw new IllegalArgumentException("El primer numero no puede ser cero ni negativo.");
        }
        if (primerNumero <= 100) {
            throw new IllegalArgumentException("El primer numero debe ser mayor que 100.");
        }
        return (double) primerNumero / segundoNumero;
    }

    public static void main(String[] args) {
        int primerNumero;
        int segundoNumero;
        double resultado;

        primerNumero = 150;
        segundoNumero = 3;
        try {
            resultado = dividirConReglas(primerNumero, segundoNumero);
            System.out.println("Resultado de la division: " + resultado);
        } catch (IllegalArgumentException e) {
            System.out.println("Error de validacion: " + e.getMessage());
        } catch (Exception e) {
            System.out.println("Error inesperado: " + e.getMessage());
        } finally {
            System.out.println("Programa finalizado.");
        }
    }
}
