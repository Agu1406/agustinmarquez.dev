package ev3.ut6_pooavanzadaestructuras.u06concurrenciamultihilo.teoria.U01_HiloThread;

/**
 * Hilo que imprime un saludo varias veces.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/agustinmarquez.dev">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class HiloSaludo extends Thread {
    private final String saludo;

    HiloSaludo(String nombre, String saludo) {
        super(nombre);
        this.saludo = saludo;
    }

    @Override
    public void run() {
        int paso;

        for (paso = 1; paso <= 3; paso++) {
            System.out.println(getName() + ": " + saludo + " " + paso);
        }
    }
}
