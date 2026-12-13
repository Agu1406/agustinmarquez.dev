package ev3.ut8_frameworksspring.u02repaso.ejercicios.resueltos;

import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.function.Function;

/**
 * OBJETIVO: Detecta una dependencia circular. Registra tres beans A, B y C donde A pide B, B pide C y C pide A. El contenedor debe lanzar una excepcion con la cadena de beans en lugar de bloquearse.
 *
 * SOLUCIÓN: El contenedor mantiene una lista con los beans que se estan creando. Si se pide uno que ya esta en la lista, hay ciclo y se lanza IllegalStateException mostrando el camino.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/agustinmarquez.dev">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E09_DependenciaCircular_Resuelto {
    static class BeanA {
        BeanA(BeanB b) {
        }
    }

    static class BeanB {
        BeanB(BeanC c) {
        }
    }

    static class BeanC {
        BeanC(BeanA a) {
        }
    }

    static class Contenedor {
        private final Map<String, Function<Contenedor, Object>> fabricas;
        private final List<String> enCreacion;
        fabricas = new HashMap<>();
        enCreacion = new ArrayList<>();

        void registrar(String nombre, Function<Contenedor, Object> fabrica) {
            fabricas.put(nombre, fabrica);
        }

        Object obtener(String nombre) {
            Object bean;

            if (enCreacion.contains(nombre)) {
                throw new IllegalStateException("Dependencia circular: " + enCreacion + " -> " + nombre);
            }
            enCreacion.add(nombre);
            try {
                bean = fabricas.get(nombre).apply(this);
            } finally {
                enCreacion.remove(nombre);
            }
            return bean;
        }
    }

    public static void main(String[] args) {
        Contenedor contenedor;

        contenedor = new Contenedor();
        contenedor.registrar("a", c -> new BeanA((BeanB) c.obtener("b")));
        contenedor.registrar("b", c -> new BeanB((BeanC) c.obtener("c")));
        contenedor.registrar("c", c -> new BeanC((BeanA) c.obtener("a")));

        try {
            contenedor.obtener("a");
        } catch (IllegalStateException ex) {
            System.out.println("Error: " + ex.getMessage());
        }
    }
}
