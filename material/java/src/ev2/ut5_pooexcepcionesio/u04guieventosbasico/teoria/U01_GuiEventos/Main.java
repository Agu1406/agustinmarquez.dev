package ev2.ut5_pooexcepcionesio.u04guieventosbasico.teoria.U01_GuiEventos;

/**
 * OBJETIVO: Puente a JavaFX: eventos y listeners. UI completa en material/javafx/.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/agustinmarquez.dev">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class Main {

    public static void main(String[] args) {
        BotonConsola boton;
        boton = new BotonConsola();
        boton.setOnClick(() -> System.out.println("Reaccion (como setOnAction en JavaFX)"));
        boton.click();
        System.out.println("Modulo: material/javafx/");
    }
}
