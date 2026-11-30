package ev2.ut5_pooexcepcionesio.u01poobasica.ejercicios.resueltos;

/**
 * OBJETIVO: Crea la clase {@code Usuario} con {@code nombre} privado. {@code setNombre}
 * rechaza {@code null} y las cadenas vacías o solo con espacios. Prueba con "Ana", con " 
 *  " y con {@code null} y muestra el nombre final.
 *
 * SOLUCIÓN: La condición comprueba {@code nombre != null} antes de usar
 * {@code trim().isEmpty()}. Los dos intentos inválidos se ignoran y el nombre se queda en
 * Ana.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E28_SetterCadenaNoVacia_Resuelto {

    static class Usuario {
        private String nombre;

        public String getNombre() {
            return nombre;
        }

        public void setNombre(String nombre) {
            if (nombre != null && !nombre.trim().isEmpty()) {
                this.nombre = nombre;
            }
        }
    }

    public static void main(String[] args) {
        Usuario usuario = new Usuario();

        usuario.setNombre("Ana");
        usuario.setNombre("   ");
        usuario.setNombre(null);

        System.out.println("Nombre final: " + usuario.getNombre());
    }
}
