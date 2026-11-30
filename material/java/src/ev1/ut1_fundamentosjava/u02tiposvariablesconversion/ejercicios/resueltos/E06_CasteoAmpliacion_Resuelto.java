package ev1.ut1_fundamentosjava.u02tiposvariablesconversion.ejercicios.resueltos;

/**
 * <p><b>OBJETIVO:</b> Con el {@code int} 14, el {@code byte} 42 y el {@code char} A ya
 * declarados, convierte el 14 a {@code double}, el 14 a {@code long}, el 42 a {@code int}
 * y la A a {@code int}. Imprime los cuatro resultados, uno por linea.</p>
 *
 * <br>
 *
 * <p><b>SOLUCIÓN:</b> Pasar a un tipo mas grande es seguro: no se pierde nada. {@code (double)}
 * agrega el decimal (14.0), {@code (long)} y {@code (int)} mantienen el numero, y
 * {@code (int)} sobre {@code 'A'} da su codigo numerico, 65.</p>
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://www.agustinmarquez.dev">Sitio web</a>
 */
public class E06_CasteoAmpliacion_Resuelto {
    public static void main(String[] args) {
        int diaFavorito = 14;
        byte edadPequena = 42;
        char letraFavorita = 'A';
        double diaComoDecimal;
        long diaComoLong;
        int edadComoEntero;
        int letraComoEntero;

        diaComoDecimal = (double) diaFavorito;
        diaComoLong = (long) diaFavorito;
        edadComoEntero = (int) edadPequena;
        letraComoEntero = (int) letraFavorita;

        System.out.println(diaComoDecimal);
        System.out.println(diaComoLong);
        System.out.println(edadComoEntero);
        System.out.println(letraComoEntero);
    }
}
