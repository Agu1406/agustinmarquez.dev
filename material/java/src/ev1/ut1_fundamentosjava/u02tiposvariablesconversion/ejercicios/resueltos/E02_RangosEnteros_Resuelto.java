package ev1.ut1_fundamentosjava.u02tiposvariablesconversion.ejercicios.resueltos;

/**
 * <p><b>OBJETIVO:</b> Declara el minimo y el maximo de los cuatro enteros: {@code byte}
 * (-128 y 127), {@code short} (-32768 y 32767), {@code int} (-2147483648 y 2147483647) y
 * {@code long} (-9223372036854775808 y 9223372036854775807). Imprime los ocho valores,
 * uno por linea.</p>
 *
 * <br>
 *
 * <p><b>SOLUCIÓN:</b> Cada entero se declara con su literal. El {@code long} lleva una L
 * final para que Java no lo lea como {@code int}. Los ocho valores se imprimen con
 * {@code System.out.println}.</p>
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://www.agustinmarquez.dev">Sitio web</a>
 */
public class E02_RangosEnteros_Resuelto {
    public static void main(String[] args) {
        byte byteMinimo = -128;
        byte byteMaximo = 127;
        short shortMinimo = -32768;
        short shortMaximo = 32767;
        int intMinimo = -2147483648;
        int intMaximo = 2147483647;
        long longMinimo = -9223372036854775808L;
        long longMaximo = 9223372036854775807L;

        System.out.println(byteMinimo);
        System.out.println(byteMaximo);
        System.out.println(shortMinimo);
        System.out.println(shortMaximo);
        System.out.println(intMinimo);
        System.out.println(intMaximo);
        System.out.println(longMinimo);
        System.out.println(longMaximo);
    }
}
