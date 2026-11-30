package ev2.ut5_pooexcepcionesio.u01poobasica.ejercicios.resueltos;

/**
 * OBJETIVO: Crea la clase {@code Persona} con {@code edad} privada. {@code setEdad} solo
 * acepta valores entre 0 y 120. Llama a {@code setEdad} con 25, -5 y 200 y muestra la
 * edad final.
 *
 * SOLUCIÓN: El setter comprueba el rango antes de asignar. -5 y 200 se rechazan y la edad
 * se queda en 25.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E23_SetterConValidacionEdad_Resuelto {

    static class Persona {
        private int edad;

        public int getEdad() {
            return edad;
        }

        public void setEdad(int edad) {
            if (edad >= 0 && edad <= 120) {
                this.edad = edad;
            }
        }
    }

    public static void main(String[] args) {
        Persona persona = new Persona();

        persona.setEdad(25);
        persona.setEdad(-5);
        persona.setEdad(200);

        System.out.println("Edad final: " + persona.getEdad());
    }
}
