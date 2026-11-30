package ev2.ut5_pooexcepcionesio.u04guieventosbasico.ejercicios.resueltos;

/**
 * OBJETIVO: Repaso: evento, listener Runnable y mencion JavaFX.
 *
 * SOLUCION: Secuencia en un solo main.

 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */

public class E10_RepasoGuiEventos_Resuelto {

    public static void main(String[] args) {
        Runnable alPulsar;
        alPulsar = () -> System.out.println("Listener ejecutado");
        System.out.println("Evento -> listener -> accion");
        alPulsar.run();
        System.out.println("En JavaFX: controls + setOnAction en material/javafx/");
    }
}
