package ev3.ut8_frameworksspring.u02repaso.ejercicios.resueltos;

import java.util.ArrayList;
import java.util.List;

/**
 * OBJETIVO: Monta a mano una aplicacion por capas: RepositorioTareas guarda, ServicioTareas valida (no acepta textos vacios) y ControladorTareas muestra. Conecta las tres capas desde main con new, de dentro hacia fuera.
 *
 * SOLUCIÓN: Cada capa recibe por constructor la capa de debajo. main crea el repositorio, luego el servicio con el repositorio y por ultimo el controlador con el servicio. El controlador no conoce el repositorio.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E01_CapasManuales_Resuelto {
    static class RepositorioTareas {
        private final List<String> tareas = new ArrayList<>();

        void guardar(String tarea) {
            tareas.add(tarea);
        }

        List<String> listar() {
            return tareas;
        }
    }

    static class ServicioTareas {
        private final RepositorioTareas repositorio;

        ServicioTareas(RepositorioTareas repositorio) {
            this.repositorio = repositorio;
        }

        void anotar(String tarea) {
            if (tarea == null || tarea.trim().isEmpty()) {
                throw new IllegalArgumentException("La tarea no puede estar vacia");
            }
            repositorio.guardar(tarea.trim());
        }

        List<String> pendientes() {
            return repositorio.listar();
        }
    }

    static class ControladorTareas {
        private final ServicioTareas servicio;

        ControladorTareas(ServicioTareas servicio) {
            this.servicio = servicio;
        }

        void anotarYMostrar(String tarea) {
            try {
                servicio.anotar(tarea);
                System.out.println("Pendientes: " + servicio.pendientes());
            } catch (IllegalArgumentException ex) {
                System.out.println("Error: " + ex.getMessage());
            }
        }
    }

    public static void main(String[] args) {
        RepositorioTareas repositorio;
        ServicioTareas servicio;
        ControladorTareas controlador;

        repositorio = new RepositorioTareas();
        servicio = new ServicioTareas(repositorio);
        controlador = new ControladorTareas(servicio);

        controlador.anotarYMostrar("Repasar IoC");
        controlador.anotarYMostrar("   ");
        controlador.anotarYMostrar("Hacer ejercicios de DI");
    }
}
