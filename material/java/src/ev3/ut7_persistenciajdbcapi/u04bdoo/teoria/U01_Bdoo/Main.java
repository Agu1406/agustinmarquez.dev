package ev3.ut7_persistenciajdbcapi.u04bdoo.teoria.U01_Bdoo;

import java.util.HashMap;
import java.util.Map;

/**
 * OBJETIVO: Idea de BDOO frente a tablas: store y retrieve de objetos en un mapa simulado.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/agustinmarquez.dev">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class Main {

    public static void main(String[] args) {
        Map<Integer, Alumno> bdoo;
        Alumno alumno;
        bdoo = new HashMap<>();
        alumno = new Alumno("Luis");
        bdoo.put(1, alumno);
        System.out.println("BDOO (simulado): " + bdoo.get(1).nombre);
        System.out.println("SQL equivalente: fila en tabla alumnos");
    }
}
