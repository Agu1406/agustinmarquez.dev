package ev2.ut5_pooexcepcionesio.u04guieventosbasico.teoria;

/**
 * OBJETIVO: Puente a JavaFX: eventos y listeners. UI completa en material/javafx/.

 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */

public class U01_GuiEventos {

    interface BotonListener {
        void alPulsar();
    }

    static class BotonConsola {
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

    public static void main(String[] args) {
        BotonConsola boton;
        boton = new BotonConsola();
        boton.setOnClick(() -> System.out.println("Reaccion (como setOnAction en JavaFX)"));
        boton.click();
        System.out.println("Modulo: material/javafx/");
    }
}
