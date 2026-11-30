package ev3.ut8_frameworksspring.u02repaso.ejercicios.resueltos;

/**
 * OBJETIVO: Configura valores en un Map de propiedades.
 *
 * SOLUCIÓN: get de claves.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E06_ConfigPorMapa_Resuelto {
    public static void main(String[] args) {
        java.util.Map<String, String> config = new java.util.HashMap<>();
        config.put("url", "jdbc:mysql://localhost/demo");
        config.put("user", "root");
        System.out.println(config.get("url"));
    }
}
