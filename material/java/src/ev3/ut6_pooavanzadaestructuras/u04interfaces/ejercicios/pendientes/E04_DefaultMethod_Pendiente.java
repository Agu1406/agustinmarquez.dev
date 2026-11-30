package ev3.ut6_pooavanzadaestructuras.u04interfaces.ejercicios.pendientes;

/**
 * OBJETIVO: Interfaz con default descripcion() y override opcional.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>

 */
public class E04_DefaultMethod_Pendiente {
    interface Saludo {
        default void hola() { System.out.println("Hola"); }
    }
    public static void main(String[] args) {}
}
