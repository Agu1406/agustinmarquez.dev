package ev3.ut7_persistenciajdbcapi.u03pooavanzado.teoria.U01_PooAvanzado;

/**
 * OBJETIVO: POO avanzada en persistencia: separar DAO (acceso), DTO (datos) y servicio
 * (reglas). Demostracion en memoria sin MySQL.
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
        dao.guardar("Ana");
        System.out.println("DAO: acceso a datos desacoplado");
        System.out.println("DTO: clase solo con datos (ver ejercicios E03)");
        System.out.println("Servicio: valida antes de llamar al DAO");
    }
}
