package ev2.ut5_pooexcepcionesio.u04guieventosbasico.teoria.U01_GuiEventos;

/**
 * Boton de consola con listener de click.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/agustinmarquez.dev">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class BotonConsola {
    private BotonListener listener;

    void setOnClick(BotonListener listener) {
        this.listener = listener;
    }

    void click() {
        System.out.println("Evento CLICK");
        if (listener != null) {
            listener.alPulsar();
        }
    }
}
