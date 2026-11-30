package ev2.ut5_pooexcepcionesio.u02excepciones.ejercicios.resueltos;

/**
 * OBJETIVO: Crea un metodo {@code leerValor(String texto, int[] valores)} que convierta el
 * texto en posicion y muestre ese elemento del array. Captura {@code NumberFormatException} y
 * {@code ArrayIndexOutOfBoundsException} con mensajes distintos. Llamalo con "hola" y con "3"
 * sobre un array de una posicion.
 *
 * SOLUCIÓN: "hola" falla en {@code parseInt}; "3" se convierte bien pero la posicion no existe
 * en el array. Dos {@code catch} concretos separan el error de formato del error de rango.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 29/04/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E06_ParseOIndice_Resuelto {

    public static void main(String[] args) {
        int[] valores;

        valores = new int[] {1};
        leerValor("hola", valores);
        leerValor("3", valores);
    }

    private static void leerValor(String texto, int[] valores) {
        int posicion;

        try {
            posicion = Integer.parseInt(texto);
            System.out.println("Valor en la posicion " + posicion + ": " + valores[posicion]);
        } catch (NumberFormatException e) {
            System.out.println("Error de formato numerico: \"" + texto + "\"");
        } catch (ArrayIndexOutOfBoundsException e) {
            System.out.println("Indice fuera de rango para el texto: \"" + texto + "\"");
        }
    }
}
