package ev2.ut5_pooexcepcionesio.u02excepciones.ejercicios.resueltos;

/**
 * OBJETIVO: Crea un metodo {@code dividir(int dividendo, int divisor)} con {@code try},
 * {@code catch} de {@code ArithmeticException} y {@code finally}. Llamalo con {@code (100, 5)}
 * y con {@code (100, 0)} para comprobar que el {@code finally} se ejecuta en ambos casos.
 *
 * SOLUCIÓN: Con divisor 5 solo se ejecuta el {@code try} y el {@code finally}. Con divisor 0
 * se ejecutan {@code try} (hasta el fallo), {@code catch} y {@code finally}.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 29/04/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E08_FinallyDivision_Resuelto {

    public static void main(String[] args) {
        dividir(100, 5);
        dividir(100, 0);
    }

    private static void dividir(int dividendo, int divisor) {
        int resultado;

        System.out.println("\nDividir " + dividendo + " entre " + divisor);
        try {
            resultado = dividendo / divisor;
            System.out.println("Resultado: " + resultado);
        } catch (ArithmeticException e) {
            System.out.println("Error aritmetico: division entre cero.");
        } finally {
            System.out.println("Finally: fin de la operacion.");
        }
    }
}
