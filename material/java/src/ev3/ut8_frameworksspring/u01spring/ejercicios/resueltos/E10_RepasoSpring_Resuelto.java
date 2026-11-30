package ev3.ut8_frameworksspring.u01spring.ejercicios.resueltos;

/**
 * OBJETIVO: Repaso IoC + DI + bean en un mini flujo.
 *
 * SOLUCIÓN: Contenedor + servicio inyectado.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E10_RepasoSpring_Resuelto {
    public static void main(String[] args) {
        java.util.Map<String, Object> contenedor = new java.util.HashMap<>();
        contenedor.put("reloj", new Reloj());
        App app = new App((Reloj) contenedor.get("reloj"));
        app.run();
    }

    static class Reloj {
        String ahora() {
            return "tick";
        }
    }

    static class App {
        private final Reloj reloj;

        App(Reloj reloj) {
            this.reloj = reloj;
        }

        void run() {
            System.out.println(reloj.ahora());
        }
    }
}
