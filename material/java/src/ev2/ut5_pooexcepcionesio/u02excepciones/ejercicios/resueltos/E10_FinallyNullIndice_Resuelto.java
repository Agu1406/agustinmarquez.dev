package ev2.ut5_pooexcepcionesio.u02excepciones.ejercicios.resueltos;

/**
 * OBJETIVO: Crea un metodo {@code leer(String texto, int[] valores, int posicion)} que muestre
 * la primera letra del texto y un valor del array. Captura {@code NullPointerException} y
 * {@code ArrayIndexOutOfBoundsException} y anade un {@code finally}. Llamalo con un caso
 * correcto, uno con texto {@code null} y uno con posicion fuera de rango.
 *
 * SOLUCIÓN: El caso correcto solo pasa por {@code try} y {@code finally}. El texto
 * {@code null} activa el primer {@code catch}; la posicion 9 activa el segundo. El
 * {@code finally} se ejecuta siempre.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 29/04/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E10_FinallyNullIndice_Resuelto {

    public static void main(String[] args) {
        int[] valores;

        valores = new int[] {1, 2};
        leer("java", valores, 0);
        leer(null, valores, 0);
        leer("java", valores, 9);
    }

    private static void leer(String texto, int[] valores, int posicion) {
        char letra;

        System.out.println("\nLeer posicion " + posicion);
        try {
            letra = texto.charAt(0);
            System.out.println("Primera letra: " + letra);
            System.out.println("Valor: " + valores[posicion]);
        } catch (NullPointerException e) {
            System.out.println("Referencia nula: el texto no existe.");
        } catch (ArrayIndexOutOfBoundsException e) {
            System.out.println("Indice fuera de rango: " + posicion);
        } finally {
            System.out.println("Finally: fin de la lectura.");
        }
    }
}
