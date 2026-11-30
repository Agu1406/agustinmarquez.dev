package ev2.ut5_pooexcepcionesio.u01poobasica.ejercicios.resueltos;

/**
 * OBJETIVO: Crea dos objetos de la clase {@code Persona} (atributos {@code nombre} y
 * {@code edad}) con datos diferentes y muestra ambos por consola.
 *
 * SOLUCIÓN: Cada {@code new Persona()} es un objeto distinto con sus propios valores. Se
 * asignan los atributos de cada uno por separado y se muestran en dos líneas.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E02_ObjetosPersona_Resuelto {

    static class Persona {
        String nombre;
        int edad;
    }

    public static void main(String[] args) {
        Persona persona1 = new Persona();
        Persona persona2 = new Persona();

        persona1.nombre = "Ana";
        persona1.edad = 20;

        persona2.nombre = "Luis";
        persona2.edad = 24;

        System.out.println(persona1.nombre + " - " + persona1.edad);
        System.out.println(persona2.nombre + " - " + persona2.edad);
    }
}
