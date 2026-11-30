package ev2.ut5_pooexcepcionesio.u02excepciones.ejercicios.resueltos;

/**
 * OBJETIVO: Crea un metodo {@code calcular(String texto)} que convierta el texto a entero y
 * calcule {@code 10 / numero}. Usa varios {@code catch} ({@code NumberFormatException} y
 * {@code ArithmeticException}) y un {@code finally}. Pruebalo con "2", "0" y "x".
 *
 * SOLUCIÓN: "2" no lanza nada, "0" lanza {@code ArithmeticException} y "x" lanza
 * {@code NumberFormatException}. El {@code finally} cierra cada intento, haya o no error.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 29/04/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E09_FinallyParseDivision_Resuelto {

    public static void main(String[] args) {
        calcular("2");
        calcular("0");
        calcular("x");
    }

    private static void calcular(String texto) {
        int numero;
        int resultado;

        System.out.println("\nEntrada: " + texto);
        try {
            numero = Integer.parseInt(texto);
            resultado = 10 / numero;
            System.out.println("10 / " + numero + " = " + resultado);
        } catch (NumberFormatException e) {
            System.out.println("Error de formato numerico.");
        } catch (ArithmeticException e) {
            System.out.println("Error aritmetico: division entre cero.");
        } finally {
            System.out.println("Finally: fin del intento.");
        }
    }
}
