package ev2.ut5_pooexcepcionesio.u04guieventosbasico.ejercicios.resueltos;

/**
 * OBJETIVO: Simula un evento CLICK: quien origina notifica y un listener reacciona.
 *
 * SOLUCION: Interfaz AccionListener y metodo alPulsar.

 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */

public class E01_IdeaDeEvento_Resuelto {
    interface AccionListener {
        void alPulsar();
    }

    static class BotonConsola {
        private AccionListener listener;

        void setListener(AccionListener listener) {
            this.listener = listener;
        }

        void simularClick() {
            System.out.println("Evento: CLICK");
            if (listener != null) {
                listener.alPulsar();
            }
        }
    }
    public static void main(String[] args) {
        BotonConsola boton;
        boton = new BotonConsola();
        boton.setListener(() -> System.out.println("Listener: accion ejecutada"));
        boton.simularClick();
    }
}
