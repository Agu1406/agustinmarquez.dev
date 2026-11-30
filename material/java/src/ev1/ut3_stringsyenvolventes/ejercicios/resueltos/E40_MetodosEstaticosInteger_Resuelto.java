package ev1.ut3_stringsyenvolventes.ejercicios.resueltos;

/**
 * OBJETIVO: Con la clase Integer muestra max(3, 9), min(3, 9), sum(3, 9), compare(5, 8),
 * compare(8, 5), la representacion binaria de 10 y la hexadecimal de 255. Muestra tambien el
 * resultado de sumar 1 a Integer.MAX_VALUE.
 *
 * SOLUCIÓN: Integer tiene metodos estaticos utiles sin crear objetos. Sumar 1 a MAX_VALUE
 * desborda y da el valor minimo, sin lanzar error.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E40_MetodosEstaticosInteger_Resuelto {
    public static void main(String[] args) {
        int maximo = Integer.MAX_VALUE;

        System.out.println("max(3, 9): " + Integer.max(3, 9));
        System.out.println("min(3, 9): " + Integer.min(3, 9));
        System.out.println("sum(3, 9): " + Integer.sum(3, 9));
        System.out.println("compare(5, 8): " + Integer.compare(5, 8));
        System.out.println("compare(8, 5): " + Integer.compare(8, 5));
        System.out.println("Binario de 10: " + Integer.toBinaryString(10));
        System.out.println("Hexadecimal de 255: " + Integer.toHexString(255));
        System.out.println("MAX_VALUE + 1: " + (maximo + 1));
    }
}
