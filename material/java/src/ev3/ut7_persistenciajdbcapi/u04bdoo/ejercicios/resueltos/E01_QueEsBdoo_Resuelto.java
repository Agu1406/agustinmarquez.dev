package ev3.ut7_persistenciajdbcapi.u04bdoo.ejercicios.resueltos;

/**
 * OBJETIVO: Explica en consola que una BDOO guarda objetos Java tal cual, sin tablas ni SQL.
 *
 * SOLUCION: Tres lineas: definicion, ejemplo de clase persistida y contraste con JDBC.

 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */

public class E01_QueEsBdoo_Resuelto {

    public static void main(String[] args) {
        System.out.println("BDOO: base orientada a objetos; persistes instancias de tus clases.");
        System.out.println("Ejemplo: guardar un Alumno con sus atributos sin mapear columnas.");
        System.out.println("SQL/JDBC trabaja con filas; BDOO trabaja con referencias a objetos.");
    }
}
