package ev2.ut5_pooexcepcionesio.u01poobasica.ejercicios.pendientes;

/**
 * OBJETIVO: Crea la clase {@code Sesion} con un contador estático {@code activas}. El
 * constructor la incrementa, el método {@code cerrar} la decrementa y el método estático
 * {@code reiniciar} la pone a 0. Abre tres sesiones, cierra una, muestra el contador,
 * reinicia y vuelve a mostrarlo.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E40_ReiniciarEstatico_Pendiente {

    static class Sesion {
        static int activas = 0;

        Sesion() {
            // TODO: sumar 1 a activas.
        }

        void cerrar() {
            // TODO: restar 1 a activas.
        }

        static void reiniciar() {
            // TODO: poner activas a 0.
        }
    }

    public static void main(String[] args) {
        // TODO 1: crear tres sesiones y cerrar una.
        // TODO 2: mostrar Sesion.activas.
        // TODO 3: reiniciar y mostrar de nuevo.
    }
}
