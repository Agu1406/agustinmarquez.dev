package ev2.ut5_pooexcepcionesio.u02excepciones.ejercicios.resueltos;

/**
 * OBJETIVO: Accede a la posicion 5 de un array de tres elementos dentro de un {@code try}.
 * Captura {@code ArrayIndexOutOfBoundsException} con UN solo {@code catch} y muestra un
 * mensaje claro.
 *
 * SOLUCIÓN: Las posiciones validas del array son 0, 1 y 2. Usar la 5 lanza
 * {@code ArrayIndexOutOfBoundsException}; el {@code catch} informa de la longitud real con
 * {@code length}.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 29/04/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E03_ArrayIndice_Resuelto {

    public static void main(String[] args) {
        int[] numeros;

        numeros = new int[] {1, 2, 3};
        try {
            System.out.println(numeros[5]);
        } catch (ArrayIndexOutOfBoundsException e) {
            System.out.println("Indice fuera de rango. Longitud del array: " + numeros.length);
        }
    }
}
