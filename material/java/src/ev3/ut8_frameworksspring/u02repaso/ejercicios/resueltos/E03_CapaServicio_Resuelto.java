package ev3.ut8_frameworksspring.u02repaso.ejercicios.resueltos;

/**
 * OBJETIVO: Servicio que solo orquesta (delega).
 *
 * SOLUCIÓN: Servicio llama a repo.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/agustinmarquez.dev">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E03_CapaServicio_Resuelto {
    public static void main(String[] args) {
        Repo repo;
        Servicio servicio;
        repo = new Repo();
        servicio = new Servicio(repo);
        servicio.ejecutar();
    }

    static class Repo {
        void guardar() {
            System.out.println("repo ok");
        }
    }

    static class Servicio {
        private final Repo repo;
        Servicio(Repo repo) { this.repo = repo; }
        void ejecutar() { repo.guardar(); }
    }
}
