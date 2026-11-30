package ev2.ut5_pooexcepcionesio.u01poobasica.ejercicios.resueltos;

/**
 * OBJETIVO: Crea la clase {@code Alumno} con constructor
 * {@code Alumno(String nombre, int edad, String curso)} usando los mismos nombres para
 * parámetros y atributos. Explica con {@code this} cuál es cuál y muestra un alumno.
 *
 * SOLUCIÓN: Cuando el parámetro y el atributo se llaman igual, {@code nombre} sin más es
 * el parámetro y {@code this.nombre} es el atributo del objeto. Sin {@code this} la
 * asignación no hace nada útil.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E13_ConstructorThisAtributos_Resuelto {

    static class Alumno {
        String nombre;
        int edad;
        String curso;

        Alumno(String nombre, int edad, String curso) {
            this.nombre = nombre;
            this.edad = edad;
            this.curso = curso;
        }
    }

    public static void main(String[] args) {
        Alumno alumno = new Alumno("Marta", 17, "1 DAW");

        System.out.println("Nombre: " + alumno.nombre);
        System.out.println("Edad: " + alumno.edad);
        System.out.println("Curso: " + alumno.curso);
    }
}
