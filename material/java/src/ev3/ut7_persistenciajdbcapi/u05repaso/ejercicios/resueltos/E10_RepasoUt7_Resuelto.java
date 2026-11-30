package ev3.ut7_persistenciajdbcapi.u05repaso.ejercicios.resueltos;

/**
 * OBJETIVO: Repaso final UT7: URL, try-with-resources simulado y DAO en memoria.
 *
 * SOLUCION: Tres mensajes encadenados en main.

 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */

public class E10_RepasoUt7_Resuelto {

    public static void main(String[] args) {
        System.out.println("1) jdbc:mysql://localhost:3306/JdbcTeoria");
        try (java.io.StringReader ignorado = new java.io.StringReader("")) {
            System.out.println("2) try-with-resources OK (StringReader de ejemplo)");
        }
        System.out.println("3) Patron DAO: interfaz + implementacion desacoplada");
    }
}
