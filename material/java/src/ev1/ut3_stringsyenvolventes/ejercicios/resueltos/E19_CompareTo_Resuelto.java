package ev1.ut3_stringsyenvolventes.ejercicios.resueltos;

/**
 * OBJETIVO: Compara dos o mas cadenas con compareTo y compareToIgnoreCase. Interpreta el
 * resultado: negativo si la primera va antes, cero si son iguales en orden, positivo si va
 * despues. Muestra los valores por consola.
 *
 * SOLUCIÓN: compareTo usa el orden lexicografico (Unicode). casa y caso difieren en a y o, asi
 * que el resultado es negativo. compareToIgnoreCase trata mayusculas y minusculas como iguales,
 * por eso Java y java dan 0.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 08/08/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E19_CompareTo_Resuelto {
    public static void main(String[] args) {
        String primera = "casa";
        String segunda = "caso";
        String mayuscula = "Java";
        String minuscula = "java";
        int orden;
        int ordenSinMayusculas;

        orden = primera.compareTo(segunda);
        System.out.println("compareTo: " + orden);
        if (orden < 0) {
            System.out.println(primera + " va antes que " + segunda);
        } else if (orden > 0) {
            System.out.println(primera + " va despues que " + segunda);
        } else {
            System.out.println("Mismo orden");
        }
        ordenSinMayusculas = mayuscula.compareToIgnoreCase(minuscula);
        System.out.println("compareToIgnoreCase: " + ordenSinMayusculas);
    }
}
