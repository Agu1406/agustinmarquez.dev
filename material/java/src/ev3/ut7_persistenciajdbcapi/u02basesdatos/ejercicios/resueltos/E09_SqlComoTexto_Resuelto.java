package ev3.ut7_persistenciajdbcapi.u02basesdatos.ejercicios.resueltos;

/**
 * OBJETIVO: Sin base de datos. Completa los cuatro metodos para que devuelvan el SQL de la tabla
 * alumnos (id, nombre, id_curso, activo): buscar por curso ordenado por nombre, insertar, cambiar
 * nombre por id y dar de baja logica. Usa marcadores ? para los valores.
 *
 * SOLUCIÓN: Cada metodo devuelve la sentencia como String con ? en lugar de valores. La baja es un
 * UPDATE de activo, no un DELETE.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E09_SqlComoTexto_Resuelto {

    static String sqlBuscarPorCurso() {
        return "SELECT id, nombre FROM alumnos WHERE id_curso = ? ORDER BY nombre";
    }

    static String sqlInsertar() {
        return "INSERT INTO alumnos (nombre, id_curso) VALUES (?, ?)";
    }

    static String sqlCambiarNombre() {
        return "UPDATE alumnos SET nombre = ? WHERE id = ?";
    }

    static String sqlDarDeBaja() {
        return "UPDATE alumnos SET activo = 0 WHERE id = ?";
    }

    public static void main(String[] args) {
        System.out.println(sqlBuscarPorCurso());
        System.out.println(sqlInsertar());
        System.out.println(sqlCambiarNombre());
        System.out.println(sqlDarDeBaja());
    }
}
