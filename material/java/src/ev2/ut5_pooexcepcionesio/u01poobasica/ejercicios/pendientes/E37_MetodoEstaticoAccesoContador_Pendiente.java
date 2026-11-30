package ev2.ut5_pooexcepcionesio.u01poobasica.ejercicios.pendientes;

/**
 * OBJETIVO: Crea la clase {@code Alumno} con un contador {@code private static int total}
 * y el método estático {@code getTotal()}. El constructor suma 1 al total. Crea cuatro
 * alumnos y muestra el total con {@code getTotal()}.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E37_MetodoEstaticoAccesoContador_Pendiente {

    static class Alumno {
        private static int total = 0;

        Alumno() {
            // TODO: sumar 1 a total.
        }

        static int getTotal() {
            // TODO: devolver total.
            return 0;
        }
    }

    public static void main(String[] args) {
        // TODO 1: crear cuatro alumnos.
        // TODO 2: mostrar Alumno.getTotal().
    }
}
