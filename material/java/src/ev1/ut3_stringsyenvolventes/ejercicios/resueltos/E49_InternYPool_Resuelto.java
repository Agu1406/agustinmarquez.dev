package ev1.ut3_stringsyenvolventes.ejercicios.resueltos;

/**
 * OBJETIVO: Crea Java como literal y como new String, y muestra == y equals. Despues aplica
 * intern() al segundo y vuelve a comparar con == contra el literal.
 *
 * SOLUCIÓN: intern devuelve la referencia del pool para ese contenido. Por eso el resultado de
 * intern si es el mismo objeto que el literal y == da true.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E49_InternYPool_Resuelto {
    public static void main(String[] args) {
        String literal = "Java";
        String conNew = new String("Java");
        String internado;

        System.out.println("literal == conNew: " + (literal == conNew));
        System.out.println("literal.equals(conNew): " + literal.equals(conNew));
        internado = conNew.intern();
        System.out.println("literal == internado: " + (literal == internado));
    }
}
