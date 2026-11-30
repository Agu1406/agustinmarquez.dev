package ev2.ut5_pooexcepcionesio.u01poobasica.ejercicios.resueltos;

/**
 * OBJETIVO: Sobrescribe {@code toString} en la clase {@code Persona} para que devuelva el
 * texto {@code Persona{nombre=Ana, edad=20}}. Imprime el objeto directamente con
 * {@code println}.
 *
 * SOLUCIÓN: Con {@code @Override} y un {@code toString} público que devuelve un String,
 * {@code println(persona)} muestra ese texto en lugar de la referencia.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E08_ToStringPersona_Resuelto {

    static class Persona {
        String nombre;
        int edad;

        @Override
        public String toString() {
            return "Persona{nombre=" + nombre + ", edad=" + edad + "}";
        }
    }

    public static void main(String[] args) {
        Persona persona = new Persona();

        persona.nombre = "Ana";
        persona.edad = 20;

        System.out.println(persona);
    }
}
