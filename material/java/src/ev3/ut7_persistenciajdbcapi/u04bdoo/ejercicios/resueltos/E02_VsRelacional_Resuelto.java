package ev3.ut7_persistenciajdbcapi.u04bdoo.ejercicios.resueltos;

/**
 * OBJETIVO: Compara una fila SQL con un objeto Alumno en memoria.
 *
 * SOLUCION: Se imprime la fila id|nombre|curso y el toString del objeto.

 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */

public class E02_VsRelacional_Resuelto {
    static class Alumno {
        int id;
        String nombre;
        String curso;

        Alumno(int id, String nombre, String curso) {
            this.id = id;
            this.nombre = nombre;
            this.curso = curso;
        }

        @Override
        public String toString() {
            return "Alumno{" + id + ", " + nombre + ", " + curso + "}";
        }
    }
    public static void main(String[] args) {
        Alumno alumno;
        alumno = new Alumno(1, "Ana", "DAW");
        System.out.println("Relacional (fila): 1 | Ana | DAW");
        System.out.println("BDOO (objeto): " + alumno);
    }
}
