package ev2.ut5_pooexcepcionesio.u01poobasica.ejercicios.resueltos;

/**
 * OBJETIVO: Escribe dos métodos estáticos en la clase del ejercicio:
 * {@code mostrarPersona(Persona)} que imprime nombre y edad, y
 * {@code cumplirAnios(Persona)} que suma 1 a la edad. Llama a ambos desde {@code main} y
 * comprueba que la edad cambia fuera del método.
 *
 * SOLUCIÓN: Al pasar un objeto a un método se pasa la referencia, así que
 * {@code cumplirAnios} modifica el objeto original. Con edad 20 sale 20 antes y 21
 * después.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E10_ObjetoComoParametro_Resuelto {

    static class Persona {
        String nombre;
        int edad;
    }

    static void mostrarPersona(Persona persona) {
        System.out.println(persona.nombre + " tiene " + persona.edad + " años");
    }

    static void cumplirAnios(Persona persona) {
        persona.edad++;
    }

    public static void main(String[] args) {
        Persona persona = new Persona();

        persona.nombre = "Ana";
        persona.edad = 20;

        mostrarPersona(persona);
        cumplirAnios(persona);
        mostrarPersona(persona);
    }
}
