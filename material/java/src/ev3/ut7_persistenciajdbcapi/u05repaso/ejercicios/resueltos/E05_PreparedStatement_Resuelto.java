package ev3.ut7_persistenciajdbcapi.u05repaso.ejercicios.resueltos;

/**
 * OBJETIVO: Contrasta consulta concatenada vs PreparedStatement con ?.
 *
 * SOLUCION: Mismo criterio que E10 inyeccion SQL de u01jdbc.

 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */

public class E05_PreparedStatement_Resuelto {

    public static void main(String[] args) {
        String entrada;
        String insegura;
        String segura;
        entrada = "Ana";
        insegura = "SELECT * FROM alumnos WHERE nombre = '" + entrada + "'";
        segura = "SELECT * FROM alumnos WHERE nombre = ?";
        System.out.println("Concatenada: " + insegura);
        System.out.println("Segura: " + segura + "  [?] = " + entrada);
    }
}
