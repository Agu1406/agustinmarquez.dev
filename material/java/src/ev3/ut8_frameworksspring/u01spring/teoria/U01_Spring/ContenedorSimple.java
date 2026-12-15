package ev3.ut8_frameworksspring.u01spring.teoria.U01_Spring;

import java.util.HashMap;
import java.util.Map;
import java.util.function.Function;

/**
 * Contenedor IoC minimo. Guarda definiciones de beans (nombre, fabrica, alcance) y crea
 * los objetos cuando alguien los pide.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/agustinmarquez.dev">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class ContenedorSimple {
    private final Map<String, Function<ContenedorSimple, Object>> fabricas = new HashMap<>();
    private final Map<String, Boolean> esSingleton = new HashMap<>();
    private final Map<String, Object> instancias = new HashMap<>();

    void registrarSingleton(String nombre, Function<ContenedorSimple, Object> fabrica) {
        fabricas.put(nombre, fabrica);
        esSingleton.put(nombre, true);
    }

    void registrarPrototype(String nombre, Function<ContenedorSimple, Object> fabrica) {
        fabricas.put(nombre, fabrica);
        esSingleton.put(nombre, false);
    }

    <T> T obtener(String nombre, Class<T> tipo) {
        Function<ContenedorSimple, Object> fabrica;
        Object bean;

        fabrica = fabricas.get(nombre);
        if (fabrica == null) {
            throw new IllegalStateException("No existe el bean '" + nombre + "'");
        }
        if (esSingleton.get(nombre)) {
            bean = instancias.get(nombre);
            if (bean == null) {
                bean = fabrica.apply(this);
                instancias.put(nombre, bean);
            }
        } else {
            bean = fabrica.apply(this);
        }
        return tipo.cast(bean);
    }
}
