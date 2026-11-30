package ev2.ut5_pooexcepcionesio.u02excepciones.ejercicios.resueltos;

/**
 * OBJETIVO: Convierte el texto "0" a entero y usalo como divisor de 10 dentro de un
 * {@code try}. Anade VARIOS {@code catch} (al menos dos) para {@code NumberFormatException} y
 * {@code ArithmeticException}, con mensajes distintos.
 *
 * SOLUCIÓN: Con "0" el {@code parseInt} funciona pero la division lanza
 * {@code ArithmeticException}. Con un texto no numerico fallaria antes el {@code parseInt}.
 * Cada {@code catch} concreto da su propio mensaje.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 29/04/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E04_ParseODivision_Resuelto {

    public static void main(String[] args) {
        String texto;
        int numero;
        int resultado;

        texto = "0";
        try {
            numero = Integer.parseInt(texto);
            resultado = 10 / numero;
            System.out.println("Resultado: " + resultado);
        } catch (NumberFormatException e) {
            System.out.println("Error de formato numerico.");
        } catch (ArithmeticException e) {
            System.out.println("Error aritmetico: division entre cero.");
        }
    }
}
