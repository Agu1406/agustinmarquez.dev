package ev1.ut3_stringsyenvolventes.ejercicios.resueltos;

/**
 * OBJETIVO: Construye en un StringBuilder la tabla del 7, del 7 x 1 al 7 x 10, una operacion
 * por linea, e imprimela una sola vez al final.
 *
 * SOLUCIÓN: El for anade cada linea al mismo StringBuilder con append y un salto de linea. Un
 * unico println al final muestra toda la tabla.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E28_TablaMultiplicar_Resuelto {
    public static void main(String[] args) {
        int numero = 7;
        int factor;
        StringBuilder tabla = new StringBuilder();

        for (factor = 1; factor <= 10; factor++) {
            tabla.append(numero).append(" x ").append(factor);
            tabla.append(" = ").append(numero * factor).append("\n");
        }
        System.out.print(tabla);
    }
}
