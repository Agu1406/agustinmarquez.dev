package ev1.ut3_stringsyenvolventes.ejercicios.resueltos;

/**
 * OBJETIVO: Con un solo StringBuilder anade un texto, un int, un double, un boolean y un char
 * usando append encadenado. Muestra el resultado con toString().
 *
 * SOLUCIÓN: append esta sobrecargado para todos los tipos y devuelve el propio StringBuilder,
 * asi que se pueden encadenar las llamadas.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E22_AppendTiposDistintos_Resuelto {
    public static void main(String[] args) {
        StringBuilder ficha = new StringBuilder();

        ficha.append("Edad: ").append(25).append(", altura: ").append(1.75);
        ficha.append(", mayor de edad: ").append(true).append(' ').append('!');
        System.out.println(ficha.toString());
    }
}
