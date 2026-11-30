package ev1.ut3_stringsyenvolventes.ejercicios.resueltos;

/**
 * OBJETIVO: Crea dos variables con el literal Ana y compara con == y con equals. Explica en un
 * comentario por que == suele dar true con literales.
 *
 * SOLUCIÓN: Los literales iguales se guardan una sola vez en el pool de Strings, asi que ambas
 * variables apuntan al mismo objeto. Aun asi, para comparar contenido se usa equals.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E06_LiteralesPool_Resuelto {
    public static void main(String[] args) {
        String literalA = "Ana";
        String literalB = "Ana";

        // Los literales iguales comparten objeto en el pool de Strings
        System.out.println("literalA == literalB: " + (literalA == literalB));
        System.out.println("literalA.equals(literalB): " + literalA.equals(literalB));
    }
}
