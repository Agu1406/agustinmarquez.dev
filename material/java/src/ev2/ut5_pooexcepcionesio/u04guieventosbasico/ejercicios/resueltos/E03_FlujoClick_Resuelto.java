package ev2.ut5_pooexcepcionesio.u04guieventosbasico.ejercicios.resueltos;

/**
 * OBJETIVO: Muestra el flujo control -> evento -> handler en consola.
 *
 * SOLUCION: Tres println en orden.

 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */

public class E03_FlujoClick_Resuelto {
    static class Controlador {
        void onClick() {
            System.out.println("3) Handler: sumar 1 al contador");
        }
    }

    static class Vista {
        void pulsarBoton(Controlador controlador) {
            System.out.println("1) Vista: boton pulsado");
            System.out.println("2) Evento: ActionEvent enviado");
            controlador.onClick();
        }
    }
    public static void main(String[] args) {
        Vista vista;
        Controlador controlador;
        vista = new Vista();
        controlador = new Controlador();
        vista.pulsarBoton(controlador);
    }
}
