package ev2.ut5_pooexcepcionesio.u01poobasica.ejercicios.resueltos;

/**
 * OBJETIVO: Crea la clase {@code Persona} con {@code dni} privado y final (solo getter,
 * sin setter) y {@code nombre} privado con getter y setter. Cambia el nombre y muestra
 * ambos datos.
 *
 * SOLUCIÓN: Un atributo {@code private final} se asigna una sola vez en el constructor y
 * no tiene setter, así que es de solo lectura. El nombre sí se puede cambiar con su
 * setter.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E22_GetterSoloLectura_Resuelto {

    static class Persona {
        private final String dni;
        private String nombre;

        Persona(String dni, String nombre) {
            this.dni = dni;
            this.nombre = nombre;
        }

        public String getDni() {
            return dni;
        }

        public String getNombre() {
            return nombre;
        }

        public void setNombre(String nombre) {
            this.nombre = nombre;
        }
    }

    public static void main(String[] args) {
        Persona persona = new Persona("12345678Z", "Ana");

        persona.setNombre("Ana Maria");

        System.out.println("DNI: " + persona.getDni());
        System.out.println("Nombre: " + persona.getNombre());
    }
}
