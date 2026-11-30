package ev2.ut5_pooexcepcionesio.u02excepciones.ejercicios.resueltos;

/**
 * OBJETIVO: Crea un metodo {@code consultar(String texto, int[] valores, int posicion)} con un
 * {@code try} que lea la longitud del texto y un valor del array. Captura
 * {@code NullPointerException} y {@code ArrayIndexOutOfBoundsException} con mensajes
 * distintos. Llamalo con {@code (null, valores, 0)} y con {@code ("hola", valores, 2)}.
 *
 * SOLUCIÓN: Con texto {@code null}, {@code length()} lanza {@code NullPointerException} antes
 * de tocar el array. Con texto valido y posicion 2 en un array de una posicion, falla el
 * indice. Un solo {@code try} y dos {@code catch} concretos distinguen ambos casos.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 29/04/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E05_NullOIndice_Resuelto {

    public static void main(String[] args) {
        int[] valores;

        valores = new int[] {1};
        consultar(null, valores, 0);
        consultar("hola", valores, 2);
    }

    private static void consultar(String texto, int[] valores, int posicion) {
        try {
            System.out.println("Longitud del texto: " + texto.length());
            System.out.println("Valor: " + valores[posicion]);
        } catch (NullPointerException e) {
            System.out.println("Referencia nula: el texto no existe.");
        } catch (ArrayIndexOutOfBoundsException e) {
            System.out.println("Indice fuera de rango: " + posicion);
        }
    }
}
