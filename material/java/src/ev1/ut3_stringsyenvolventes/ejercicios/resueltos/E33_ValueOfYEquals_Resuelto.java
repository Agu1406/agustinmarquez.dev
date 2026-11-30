package ev1.ut3_stringsyenvolventes.ejercicios.resueltos;

/**
 * OBJETIVO: Crea dos Integer con valor 100, uno con valueOf desde el texto 100 y otro con el
 * literal, e imprime == y equals. Repite la comparacion con 1000.
 *
 * SOLUCIÓN: Con 100, == da true por la cache de Integer (de -128 a 127). Con 1000, == da false
 * y equals da true. Para contenido se usa siempre equals.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 03/06/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E33_ValueOfYEquals_Resuelto {
    public static void main(String[] args) {
        Integer cienDesdeTexto = Integer.valueOf("100");
        Integer cienLiteral = 100;
        Integer milA = Integer.valueOf(1000);
        Integer milB = Integer.valueOf(1000);

        System.out.println("100: == -> " + (cienDesdeTexto == cienLiteral));
        System.out.println("100: equals -> " + cienDesdeTexto.equals(cienLiteral));
        System.out.println("1000: == -> " + (milA == milB));
        System.out.println("1000: equals -> " + milA.equals(milB));
    }
}
