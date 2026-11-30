package ev3.ut7_persistenciajdbcapi.u01jdbc.ejercicios.resueltos;

/**
 * OBJETIVO: Sin base de datos. Dado el texto de entrada ' OR '1'='1, imprime la consulta
 * construida concatenando, la consulta con marcador ? y el aviso Entrada peligrosa si el texto
 * contiene una comilla simple.
 *
 * SOLUCIÓN: Se concatena la entrada dentro del SQL para mostrar como cambia la consulta. La
 * version segura deja el ? y pasa el valor aparte. contains comprueba la comilla simple.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E10_InyeccionSql_Resuelto {

    public static void main(String[] args) {
        String entrada;
        String consultaConcatenada;
        String consultaSegura;

        entrada = "' OR '1'='1";
        consultaConcatenada = "SELECT * FROM libros WHERE titulo = '" + entrada + "'";
        consultaSegura = "SELECT * FROM libros WHERE titulo = ?";

        System.out.println("Concatenada: " + consultaConcatenada);
        System.out.println("Con parametro: " + consultaSegura + "  [?] = " + entrada);

        if (entrada.contains("'")) {
            System.out.println("Entrada peligrosa: la concatenacion cambiaria la consulta.");
        }
    }
}
