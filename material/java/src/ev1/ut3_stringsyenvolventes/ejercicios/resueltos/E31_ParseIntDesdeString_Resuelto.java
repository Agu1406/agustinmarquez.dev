package ev1.ut3_stringsyenvolventes.ejercicios.resueltos;

/**
 * OBJETIVO: Implementa parsearEntero(String): devuelve el entero o -1 si el texto no es valido.
 * Prueba con 10, abc y -5.
 *
 * SOLUCIÓN: parseInt convierte el texto. Si lanza NumberFormatException, el metodo devuelve -1.
 * abc no es un entero.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 03/06/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E31_ParseIntDesdeString_Resuelto {
    public static int parsearEntero(String texto) {
        try {
            return Integer.parseInt(texto);
        } catch (NumberFormatException excepcion) {
            return -1;
        }
    }

    public static void main(String[] args) {
        System.out.println(parsearEntero("10"));
        System.out.println(parsearEntero("abc"));
        System.out.println(parsearEntero("-5"));
    }
}
