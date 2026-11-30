package ev2.ut5_pooexcepcionesio.u02excepciones.ejercicios.resueltos;

/**
 * OBJETIVO: Convierte el texto "abc" a entero con {@code Integer.parseInt} dentro de un
 * {@code try}. Captura el fallo con UN solo {@code catch} de {@code NumberFormatException} y
 * muestra un mensaje claro.
 *
 * SOLUCIÓN: El {@code parseInt} lanza {@code NumberFormatException} porque "abc" no es un
 * numero. El {@code catch} concreto evita que el programa se detenga y el mensaje usa
 * {@code getClass().getSimpleName()}.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 29/04/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E01_NumberFormat_Resuelto {

    public static void main(String[] args) {
        int numero;

        try {
            numero = Integer.parseInt("abc");
            System.out.println("Numero leido: " + numero);
        } catch (NumberFormatException e) {
            System.out.println("Error controlado: " + e.getClass().getSimpleName());
        }
    }
}
