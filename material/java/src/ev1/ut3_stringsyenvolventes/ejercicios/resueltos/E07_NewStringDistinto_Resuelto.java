package ev1.ut3_stringsyenvolventes.ejercicios.resueltos;

/**
 * OBJETIVO: Crea Ana como literal y otro String con new String("Ana"). Muestra el resultado de
 * == y de equals y observa la diferencia.
 *
 * SOLUCIÓN: new String siempre crea un objeto nuevo fuera del pool. == compara referencias y da
 * false; equals compara el contenido y da true.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E07_NewStringDistinto_Resuelto {
    public static void main(String[] args) {
        String literal = "Ana";
        String conNew = new String("Ana");

        System.out.println("literal == conNew: " + (literal == conNew));
        System.out.println("literal.equals(conNew): " + literal.equals(conNew));
    }
}
