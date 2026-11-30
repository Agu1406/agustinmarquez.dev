/**
 * OBJETIVO: DTO AlumnoDto solo con datos.
 *
 * SOLUCION: toString para mostrar.

 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */

package ev3.ut7_persistenciajdbcapi.u03pooavanzado.ejercicios.resueltos;

public class E03_DtoAlumno_Resuelto {
    static class AlumnoDto {
        private final int id;
        private final String nombre;
        private final String curso;
        AlumnoDto(int id, String nombre, String curso) {
            this.id = id;
            this.nombre = nombre;
            this.curso = curso;
        }
        @Override
        public String toString() {
            return id + " | " + nombre + " | " + curso;
        }
    }
    public static void main(String[] args) {
        AlumnoDto dto;
        dto = new AlumnoDto(1, "Ana", "DAW");
        System.out.println("DTO: " + dto);
    }
}
