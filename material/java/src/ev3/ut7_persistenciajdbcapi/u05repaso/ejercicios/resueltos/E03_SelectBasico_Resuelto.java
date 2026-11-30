package ev3.ut7_persistenciajdbcapi.u05repaso.ejercicios.resueltos;

/**
 * OBJETIVO: Imprime un SELECT y filas simuladas sin ejecutar en MySQL.
 *
 * SOLUCION: Lista en memoria sustituye ResultSet.

 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */

public class E03_SelectBasico_Resuelto {
    static class FilaLibro {
        int id;
        String titulo;

        FilaLibro(int id, String titulo) {
            this.id = id;
            this.titulo = titulo;
        }
    }
    public static void main(String[] args) {
        String sql;
        java.util.List<FilaLibro> filas;
        FilaLibro fila;
        sql = "SELECT id, titulo FROM libros ORDER BY id";
        System.out.println("SQL: " + sql);
        filas = new java.util.ArrayList<>();
        filas.add(new FilaLibro(1, "Java"));
        filas.add(new FilaLibro(2, "SQL"));
        for (FilaLibro elemento : filas) {
            fila = elemento;
            System.out.println("[" + fila.id + "] " + fila.titulo);
        }
    }
}
