package ev2.ut5_pooexcepcionesio.u02excepciones.ejercicios.resueltos;

/**
 * OBJETIVO: Convierte el texto "456" a entero dentro de un {@code try}. Captura
 * {@code NumberFormatException} y anade un {@code finally} que SIEMPRE muestre un mensaje
 * final.
 *
 * SOLUCIÓN: Aunque la conversion funcione y el {@code catch} no se ejecute, el {@code finally}
 * se ejecuta igualmente. Sirve para cierres y mensajes de fin de operacion.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 29/04/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E07_FinallyLecturaNumerica_Resuelto {

    public static void main(String[] args) {
        String texto;
        int numero;

        texto = "456";
        try {
            numero = Integer.parseInt(texto);
            System.out.println("Numero leido: " + numero);
        } catch (NumberFormatException e) {
            System.out.println("Error de formato numerico.");
        } finally {
            System.out.println("Finally: fin de la lectura.");
        }
    }
}
