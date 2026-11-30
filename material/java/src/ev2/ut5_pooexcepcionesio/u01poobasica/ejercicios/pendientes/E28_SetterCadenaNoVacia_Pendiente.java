package ev2.ut5_pooexcepcionesio.u01poobasica.ejercicios.pendientes;

/**
 * OBJETIVO: Crea la clase {@code Usuario} con {@code nombre} privado. {@code setNombre}
 * rechaza {@code null} y las cadenas vacías o solo con espacios. Prueba con "Ana", con " 
 *  " y con {@code null} y muestra el nombre final.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E28_SetterCadenaNoVacia_Pendiente {

    static class Usuario {
        private String nombre;

        public String getNombre() {
            return nombre;
        }

        public void setNombre(String nombre) {
            // TODO: aceptar solo si no es null ni esta vacio (trim).
        }
    }

    public static void main(String[] args) {
        // TODO 1: crear un Usuario.
        // TODO 2: llamar a setNombre con "Ana", "   " y null.
        // TODO 3: mostrar el nombre final.
    }
}
