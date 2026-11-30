package ev1.ut3_stringsyenvolventes.ejercicios.resueltos;

/**
 * OBJETIVO: Crea Java como literal, como Ja + va (dos literales) y como una variable parte con
 * Ja mas va. Muestra == y equals de los tres contra el literal y explica en un comentario cual
 * da false.
 *
 * SOLUCIÓN: Ja + va con dos literales lo resuelve el compilador y queda en el pool, asi que ==
 * da true. Con una variable, la concatenacion se hace al ejecutar y crea un objeto nuevo: == da
 * false. equals da true en todos.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E42_DobleIgualContraEquals_Resuelto {
    public static void main(String[] args) {
        String literal = "Java";
        String dosLiterales = "Ja" + "va";
        String parte = "Ja";
        String conVariable = parte + "va";

        System.out.println("dosLiterales == literal: " + (dosLiterales == literal));
        System.out.println("conVariable == literal: " + (conVariable == literal));
        System.out.println("dosLiterales.equals(literal): " + dosLiterales.equals(literal));
        System.out.println("conVariable.equals(literal): " + conVariable.equals(literal));
        // conVariable se crea al ejecutar: es otro objeto y == da false
    }
}
