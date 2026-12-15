package ev3.ut7_persistenciajdbcapi.u02basesdatos.teoria.U04_CapasYDao;

/**
 * Teoria: capas de una aplicacion con base de datos y patron DAO (UT7). Demo con un DAO en
 * memoria.
 *
 * Objetivo: separar el acceso a datos del resto del programa.
 *
 * Capa de presentacion: pide y muestra datos (consola, web, API). Capa de servicio: reglas de
 * negocio. Capa de datos: DAO (Data Access Object), la unica que sabe como se guardan los datos.
 *
 * El DAO se define como interface (contrato) y se implementa con JDBC, con Hibernate o, como aqui,
 * con una lista en memoria. El servicio solo depende de la interface, asi se puede cambiar la
 * implementacion sin tocar el resto (principio D de SOLID).
 *
 * Operaciones minimas del DAO: insertar, buscar por id, listar y dar de baja. La baja es logica
 * (activo = false), de acuerdo con la regla de CRUD del repositorio.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/agustinmarquez.dev">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class Main {

    public static void main(String[] args) {
        AlumnoDao dao;

        dao = new AlumnoDaoMemoria();
        dao.insertar(new Alumno(1, "Ana"));
        dao.insertar(new Alumno(2, "Luis"));
        dao.insertar(new Alumno(3, "Marta"));

        System.out.println("Activos: " + dao.listarActivos().size());
        System.out.println("Baja del id 2: " + dao.darDeBaja(2));
        System.out.println("Activos tras la baja: " + dao.listarActivos().size());
        System.out.println("El alumno 2 sigue existiendo (baja logica): " + (dao.buscarPorId(2) != null));
    }
}
