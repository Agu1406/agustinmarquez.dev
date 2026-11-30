package ev3.ut7_persistenciajdbcapi.u01jdbc.ejercicios.pendientes;

/**
 * OBJETIVO: Mueve 3 unidades de stock del libro 1 al libro 2 en una transaccion: desactiva el
 * autocommit, resta al origen (solo si hay stock), suma al destino y haz commit. Si algo falla,
 * rollback.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E09_TransferirStock_Pendiente {

    public static void main(String[] args) {
        // TODO: conexion.setAutoCommit(false)
        // TODO: UPDATE libros SET stock = stock - ? WHERE id = ? AND stock >= ?
        // TODO: UPDATE libros SET stock = stock + ? WHERE id = ?
        // TODO: commit si todo va bien, rollback si hay SQLException
    }
}
