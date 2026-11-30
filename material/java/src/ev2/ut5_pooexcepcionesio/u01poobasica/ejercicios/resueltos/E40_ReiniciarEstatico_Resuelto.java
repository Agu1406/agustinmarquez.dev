package ev2.ut5_pooexcepcionesio.u01poobasica.ejercicios.resueltos;

/**
 * OBJETIVO: Crea la clase {@code Sesion} con un contador estático {@code activas}. El
 * constructor la incrementa, el método {@code cerrar} la decrementa y el método estático
 * {@code reiniciar} la pone a 0. Abre tres sesiones, cierra una, muestra el contador,
 * reinicia y vuelve a mostrarlo.
 *
 * SOLUCIÓN: El contador compartido sube al crear y baja al cerrar. {@code reiniciar} es
 * estático porque actúa sobre el estado de la clase y no de un objeto. Salen 2 y después
 * 0.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E40_ReiniciarEstatico_Resuelto {

    static class Sesion {
        static int activas = 0;

        Sesion() {
            activas++;
        }

        void cerrar() {
            activas--;
        }

        static void reiniciar() {
            activas = 0;
        }
    }

    public static void main(String[] args) {
        Sesion sesion1 = new Sesion();
        Sesion sesion2 = new Sesion();
        Sesion sesion3 = new Sesion();

        sesion1.cerrar();
        System.out.println("Sesiones activas: " + Sesion.activas);

        Sesion.reiniciar();
        System.out.println("Tras reiniciar: " + Sesion.activas);
    }
}
