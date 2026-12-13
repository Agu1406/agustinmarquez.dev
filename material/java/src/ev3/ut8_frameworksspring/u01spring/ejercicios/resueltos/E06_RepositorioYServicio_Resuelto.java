package ev3.ut8_frameworksspring.u01spring.ejercicios.resueltos;

/**
 * OBJETIVO: Servicio que lista alumnos usando un repositorio en memoria.
 *
 * SOLUCIÓN: Repo en StringBuilder; servicio delega.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/agustinmarquez.dev">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E06_RepositorioYServicio_Resuelto {
    public static void main(String[] args) {
        RepositorioMemoria repo;
        ServicioAlumnos servicio;
        repo = new RepositorioMemoria();
        servicio = new ServicioAlumnos(repo);
        servicio.alta("Ana");
        servicio.alta("Luis");
        System.out.println(servicio.listar());
    }

    static class RepositorioMemoria {
        private final StringBuilder datos = new StringBuilder();

        void guardar(String nombre) {
            if (datos.length() > 0) {
                datos.append(", ");
            }
            datos.append(nombre);
        }

        String todos() {
            return datos.toString();
        }
    }

    static class ServicioAlumnos {
        private final RepositorioMemoria repositorio;

        ServicioAlumnos(RepositorioMemoria repositorio) {
            this.repositorio = repositorio;
        }

        void alta(String nombre) {
            repositorio.guardar(nombre);
        }

        String listar() {
            return repositorio.todos();
        }
    }
}
