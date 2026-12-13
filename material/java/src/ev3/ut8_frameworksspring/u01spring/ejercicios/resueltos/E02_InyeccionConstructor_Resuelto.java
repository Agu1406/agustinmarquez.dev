package ev3.ut8_frameworksspring.u01spring.ejercicios.resueltos;

/**
 * OBJETIVO: Inyecta un repositorio en un servicio por constructor.
 *
 * SOLUCIÓN: Clases internas con DI por constructor.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/agustinmarquez.dev">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E02_InyeccionConstructor_Resuelto {
    public static void main(String[] args) {
        Repositorio repo;
        Servicio servicio;
        repo = new Repositorio();
        servicio = new Servicio(repo);
        servicio.guardar("dato");
    }

    static class Repositorio {
        void guardar(String valor) {
            System.out.println("repo:" + valor);
        }
    }

    static class Servicio {
        private final Repositorio repositorio;

        Servicio(Repositorio repositorio) {
            this.repositorio = repositorio;
        }

        void guardar(String valor) {
            repositorio.guardar(valor);
        }
    }
}
