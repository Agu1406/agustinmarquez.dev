package ev2.ut5_pooexcepcionesio.u02excepciones.ejercicios.resueltos;

/**
 * OBJETIVO: Provoca un {@code NullPointerException} y un
 * {@code ArrayIndexOutOfBoundsException} en dos bloques {@code try} separados. Captura cada
 * uno con su {@code catch} concreto e imprime el nombre de la excepcion. Teoria:
 * {@code U02_ExcepcionesConceptos}.
 *
 * SOLUCIÓN: Un {@code try-catch} por tipo evita mezclar mensajes. {@code NullPointerException}
 * aparece al llamar metodos sobre {@code null}; {@code ArrayIndexOutOfBoundsException} al usar
 * un indice fuera de rango.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 06/09/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E12_NullPointerYArray_Resuelto {

    public static void main(String[] args) {
        String texto;
        int[] numeros;

        texto = null;
        numeros = new int[] {10, 20};

        try {
            System.out.println(texto.length());
        } catch (NullPointerException e) {
            System.out.println("Capturado: " + e.getClass().getSimpleName());
        }

        try {
            System.out.println(numeros[5]);
        } catch (ArrayIndexOutOfBoundsException e) {
            System.out.println("Capturado: " + e.getClass().getSimpleName());
            System.out.println("Mensaje: " + e.getMessage());
        }
    }
}
