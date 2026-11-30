package ev1.ut3_stringsyenvolventes.ejercicios.resueltos;

/**
 * OBJETIVO: Recorre un array con null, Ana y Luis y comprueba en cada posicion si el valor es
 * Ana usando la constante primero: Ana.equals(valor). Explica en un comentario por que no falla
 * con null.
 *
 * SOLUCIÓN: Llamar a equals sobre una variable null lanza NullPointerException. Con la
 * constante delante, Ana.equals(null) simplemente da false.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E45_EqualsNullSeguro_Resuelto {
    public static void main(String[] args) {
        String[] nombres = {null, "Ana", "Luis"};
        int posicion;

        for (posicion = 0; posicion < nombres.length; posicion++) {
            // "Ana".equals(null) da false; nombres[posicion].equals("Ana") fallaria con null
            System.out.println(nombres[posicion] + " es Ana: " + "Ana".equals(nombres[posicion]));
        }
    }
}
