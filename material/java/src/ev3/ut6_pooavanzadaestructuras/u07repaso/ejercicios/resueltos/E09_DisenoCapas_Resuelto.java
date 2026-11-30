package ev3.ut6_pooavanzadaestructuras.u07repaso.ejercicios.resueltos;

/**
 * OBJETIVO: Servicio usa Repositorio.
 *
 * SOLUCIÓN: Capas
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>

 */
public class E09_DisenoCapas_Resuelto {
    static class Repositorio {
        String buscarId(int id) { return "dato-" + id; }
    }
    static class Servicio {
        private final Repositorio repo;
        Servicio(Repositorio repo) { this.repo = repo; }
        void mostrar(int id) {
            System.out.println(repo.buscarId(id));
        }
    }
    public static void main(String[] args) {
        Servicio s = new Servicio(new Repositorio());
        s.mostrar(1);
    }
}
