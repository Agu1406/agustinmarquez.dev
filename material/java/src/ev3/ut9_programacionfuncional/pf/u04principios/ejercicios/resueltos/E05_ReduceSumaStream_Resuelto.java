package ev3.ut9_programacionfuncional.pf.u04principios.ejercicios.resueltos;

// List.of fabrica listas inmutables de solo lectura, seguras como fuente de datos de prueba.
import java.util.List;

/**
 * OBJETIVO: Suma todos los enteros de la lista con reduce e imprime el total (1+2+3+4=10).
 *
 * SOLUCIÓN: reduce acumula 1+2+3+4 e imprime 10. Conceptos: reduce terminal; Integer::sum method
 * reference; Sin bucle for acumulador manual.
 * Salida al ejecutar main:
 * 10
 *
 * @author Agustin. A. Marquez. Pina
 * @since 03/06/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E05_ReduceSumaStream_Resuelto {
    public static void main(String[] args) {
        // Cuatro enteros 1..4 cuya suma funcional debe ser 10.
        List<Integer> numeros = List.of(1, 2, 3, 4);
        // reduce(0, Integer::sum) acumula todos los elementos sin variable acumulador manual.
        int suma = numeros.stream().reduce(0, Integer::sum);
        // Muestra 10: suma 1+2+3+4 obtenida con terminal reduce del stream.
        System.out.println(suma);
    }
}
