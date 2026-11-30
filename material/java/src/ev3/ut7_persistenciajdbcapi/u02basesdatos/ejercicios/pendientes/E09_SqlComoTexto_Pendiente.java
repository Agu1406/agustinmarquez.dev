package ev3.ut7_persistenciajdbcapi.u02basesdatos.ejercicios.pendientes;

/**
 * OBJETIVO: Sin base de datos. Completa los cuatro metodos para que devuelvan el SQL de la tabla
 * alumnos (id, nombre, id_curso, activo): buscar por curso ordenado por nombre, insertar, cambiar
 * nombre por id y dar de baja logica. Usa marcadores ? para los valores.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E09_SqlComoTexto_Pendiente {

    static String sqlBuscarPorCurso() {
        // TODO: devolver un SELECT de id y nombre de alumnos con id_curso = ? ordenados por nombre
        return "";
    }

    static String sqlInsertar() {
        // TODO: devolver un INSERT en alumnos (nombre, id_curso) con dos marcadores ?
        return "";
    }

    static String sqlCambiarNombre() {
        // TODO: devolver un UPDATE del nombre por id con marcadores ?
        return "";
    }

    static String sqlDarDeBaja() {
        // TODO: devolver un UPDATE que ponga activo = 0 por id (baja logica)
        return "";
    }

    public static void main(String[] args) {
        System.out.println(sqlBuscarPorCurso());
        System.out.println(sqlInsertar());
        System.out.println(sqlCambiarNombre());
        System.out.println(sqlDarDeBaja());
    }
}
