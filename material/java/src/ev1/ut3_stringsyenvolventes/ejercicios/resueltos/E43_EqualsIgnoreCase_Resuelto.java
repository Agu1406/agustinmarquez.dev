package ev1.ut3_stringsyenvolventes.ejercicios.resueltos;

/**
 * OBJETIVO: Compara Java con JAVA y con java usando equals y equalsIgnoreCase. Muestra los
 * cuatro resultados.
 *
 * SOLUCIÓN: equals distingue mayusculas y minusculas; equalsIgnoreCase no.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E43_EqualsIgnoreCase_Resuelto {
    public static void main(String[] args) {
        String normal = "Java";
        String mayusculas = "JAVA";
        String minusculas = "java";

        System.out.println("equals con JAVA: " + normal.equals(mayusculas));
        System.out.println("equals con java: " + normal.equals(minusculas));
        System.out.println("equalsIgnoreCase con JAVA: " + normal.equalsIgnoreCase(mayusculas));
        System.out.println("equalsIgnoreCase con java: " + normal.equalsIgnoreCase(minusculas));
    }
}
