package ev3.ut8_frameworksspring.u02repaso.teoria.U01_RepasoUt8;

import java.lang.reflect.Constructor;
import java.util.HashMap;
import java.util.HashSet;
import java.util.Map;
import java.util.Set;

/**
 * Contenedor con reflexion: resuelve el constructor, pide cada parametro y cachea
 * singletons. Detecta clases sin marcar y dependencias circulares.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/agustinmarquez.dev">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class ContenedorReflexivo {
    private final Map<Class<?>, Class<?>> implementaciones = new HashMap<>();
    private final Map<Class<?>, Object> singletons = new HashMap<>();
    private final Set<Class<?>> enCreacion = new HashSet<>();

    void registrar(Class<?> contrato, Class<?> implementacion) {
        implementaciones.put(contrato, implementacion);
    }

    <T> T obtener(Class<T> tipo) {
        Class<?> clase;
        Constructor<?> constructor;
        Class<?>[] tiposParametros;
        Object[] argumentos;
        Object bean;
        int posicion;

        bean = singletons.get(tipo);
        if (bean != null) {
            return tipo.cast(bean);
        }
        clase = implementaciones.getOrDefault(tipo, tipo);
        if (!clase.isAnnotationPresent(Componente.class)) {
            throw new IllegalStateException(clase.getSimpleName() + " no esta anotada con @Componente");
        }
        if (!enCreacion.add(clase)) {
            throw new IllegalStateException("Dependencia circular en " + clase.getSimpleName());
        }
        try {
            constructor = clase.getDeclaredConstructors()[0];
            constructor.setAccessible(true);
            tiposParametros = constructor.getParameterTypes();
            argumentos = new Object[tiposParametros.length];
            for (posicion = 0; posicion < tiposParametros.length; posicion++) {
                argumentos[posicion] = obtener(tiposParametros[posicion]);
            }
            bean = constructor.newInstance(argumentos);
        } catch (ReflectiveOperationException ex) {
            throw new IllegalStateException("No se pudo crear " + clase.getSimpleName(), ex);
        } finally {
            enCreacion.remove(clase);
        }
        singletons.put(tipo, bean);
        return tipo.cast(bean);
    }
}
