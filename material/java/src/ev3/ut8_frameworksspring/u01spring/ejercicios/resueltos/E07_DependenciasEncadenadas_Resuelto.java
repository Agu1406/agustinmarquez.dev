package ev3.ut8_frameworksspring.u01spring.ejercicios.resueltos;

import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.function.Function;

/**
 * OBJETIVO: Registra en un contenedor tres beans encadenados (RepositorioAlumnos, ServicioAlumnos y ControladorAlumnos) y pide solo el controlador. El contenedor debe construir toda la cadena.
 *
 * SOLUCIÓN: Cada fabrica recibe el contenedor y pide a su vez las dependencias que necesita. Al pedir el controlador se crea el servicio y, antes, el repositorio.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/agustinmarquez.dev">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E07_DependenciasEncadenadas_Resuelto {
    static class RepositorioAlumnos {
        private final List<String> alumnos = new ArrayList<>();

        void guardar(String alumno) {
            alumnos.add(alumno);
        }

        List<String> listar() {
            return alumnos;
        }
    }

    static class ServicioAlumnos {
        private final RepositorioAlumnos repositorio;

        ServicioAlumnos(RepositorioAlumnos repositorio) {
            this.repositorio = repositorio;
        }

        void matricular(String alumno) {
            repositorio.guardar(alumno);
        }

        List<String> matriculados() {
            return repositorio.listar();
        }
    }

    static class ControladorAlumnos {
        private final ServicioAlumnos servicio;

        ControladorAlumnos(ServicioAlumnos servicio) {
            this.servicio = servicio;
        }

        void matricularYMostrar(String alumno) {
            servicio.matricular(alumno);
            System.out.println("Matriculados: " + servicio.matriculados());
        }
    }

    static class Contenedor {
        private final Map<String, Function<Contenedor, Object>> fabricas;
        private final Map<String, Object> instancias;
        fabricas = new HashMap<>();
        instancias = new HashMap<>();

        void registrar(String nombre, Function<Contenedor, Object> fabrica) {
            fabricas.put(nombre, fabrica);
        }

        <T> T obtener(String nombre, Class<T> tipo) {
            Object bean;

            bean = instancias.get(nombre);
            if (bean == null) {
                bean = fabricas.get(nombre).apply(this);
                instancias.put(nombre, bean);
            }
            return tipo.cast(bean);
        }
    }

    public static void main(String[] args) {
        Contenedor contenedor;
        ControladorAlumnos controlador;

        contenedor = new Contenedor();
        contenedor.registrar("repositorio", c -> new RepositorioAlumnos());
        contenedor.registrar("servicio", c -> new ServicioAlumnos(c.obtener("repositorio", RepositorioAlumnos.class)));
        contenedor.registrar("controlador", c -> new ControladorAlumnos(c.obtener("servicio", ServicioAlumnos.class)));

        controlador = contenedor.obtener("controlador", ControladorAlumnos.class);
        controlador.matricularYMostrar("Lucia");
        controlador.matricularYMostrar("Pablo");
    }
}
