package ev3.ut8_frameworksspring.u02repaso.teoria.U01_RepasoUt8;

import java.util.Properties;

/**
 * Configuracion externa, equivalente a leer {@code application.properties}.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/agustinmarquez.dev">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
@Componente
public class Configuracion {
    private final Properties propiedades = new Properties();

    public Configuracion() {
        propiedades.setProperty("app.nombre", "Tienda de aula");
        propiedades.setProperty("app.iva", "21");
    }

    String get(String clave, String valorPorDefecto) {
        return propiedades.getProperty(clave, valorPorDefecto);
    }
}
