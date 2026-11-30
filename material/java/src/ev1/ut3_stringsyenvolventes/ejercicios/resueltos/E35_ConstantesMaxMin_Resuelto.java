package ev1.ut3_stringsyenvolventes.ejercicios.resueltos;

/**
 * OBJETIVO: Muestra el valor maximo y minimo de Integer, el maximo de Byte, Short y Long, y el
 * maximo de Double usando las constantes de cada clase envolvente.
 *
 * SOLUCIÓN: Cada clase envolvente tiene constantes MAX_VALUE y MIN_VALUE con los limites de su
 * tipo primitivo.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E35_ConstantesMaxMin_Resuelto {
    public static void main(String[] args) {
        System.out.println("Integer max: " + Integer.MAX_VALUE);
        System.out.println("Integer min: " + Integer.MIN_VALUE);
        System.out.println("Byte max: " + Byte.MAX_VALUE);
        System.out.println("Short max: " + Short.MAX_VALUE);
        System.out.println("Long max: " + Long.MAX_VALUE);
        System.out.println("Double max: " + Double.MAX_VALUE);
    }
}
