/**
 * OBJETIVO: Simula AlumnoDaoJdbc sin MySQL: imprime SQL con marcadores ?.
 *
 * SOLUCION: insertar y buscarPorId muestran PreparedStatement sin conectar.

 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */

package ev3.ut7_persistenciajdbcapi.u03pooavanzado.ejercicios.resueltos;

public class E02_ImplJdbcDao_Resuelto {

    static class AlumnoJdbc {
        int id;
        String nombre;

        AlumnoJdbc(int id, String nombre) {
            this.id = id;
            this.nombre = nombre;
        }
    }

    static class AlumnoDaoJdbcSimulado {
        void insertar(AlumnoJdbc alumno) {
            String sql;
            sql = "INSERT INTO alumnos (id, nombre) VALUES (?, ?)";
            System.out.println("Ejecutaria: " + sql);
            System.out.println("  setInt(1, " + alumno.id + "); setString(2, " + alumno.nombre + ");");
        }

        void buscarPorId(int id) {
            String sql;
            sql = "SELECT id, nombre FROM alumnos WHERE id = ?";
            System.out.println("Ejecutaria: " + sql);
            System.out.println("  setInt(1, " + id + ");");
        }
    }

    public static void main(String[] args) {
        AlumnoDaoJdbcSimulado dao;
        AlumnoJdbc alumno;

        dao = new AlumnoDaoJdbcSimulado();
        alumno = new AlumnoJdbc(3, "Luis");
        dao.insertar(alumno);
        dao.buscarPorId(3);
    }
}
