package ev3.ut9_programacionfuncional.pf.u01lambda.ejercicios.resueltos;

// List.of fabrica listas inmutables de solo lectura, seguras como fuente de datos de prueba.
import java.util.List;

/**
 * OBJETIVO: Recorre nums e imprime cada numero con el prefijo "N=" usando forEach y lambda.
 *
 * SOLUCIÓN: Aplica forEach con lambda que antepone "N=" a cada entero de la lista y escribe una
 * linea por elemento en consola. Conceptos: Consumer implicito en forEach; Iteracion sin indice
 * manual; Efecto lateral acotado a System.out.
 * Salida al ejecutar main:
 * N=3
 * N=1
 * N=4
 *
 * @author Agustin. A. Marquez. Pina
 * @since 03/06/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E06_ForEachConsumer_Resuelto {
    public static void main(String[] args) {
        // Tres enteros de ejemplo sobre los que forEach ejecutara la accion de impresion.
        List<Integer> numeros = List.of(3, 1, 4);
        // forEach aplica Consumer lambda: efecto lateral controlado (println) por elemento.
        numeros.forEach(numero -> System.out.println("N=" + numero));
    }
}
