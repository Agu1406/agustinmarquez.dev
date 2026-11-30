package ev3.ut9_programacionfuncional.pf.u05repaso.ejercicios.resueltos;

// List.of fabrica listas inmutables de solo lectura, seguras como fuente de datos de prueba.
import java.util.List;

/**
 * OBJETIVO: Introducir parallelStream para procesamiento concurrente simple; aqui reduce
 * conmutativo suma enteros. Suma 1+2+3+4+5 con parallelStream reduce e imprime 15.
 *
 * SOLUCIÓN: parallelStream reduce imprime 15. Conceptos: parallelStream fork/join interno; reduce
 * asociativo conmutativo; Uso prudente en datos grandes.
 * Salida al ejecutar main:
 * 15
 *
 * @author Agustin. A. Marquez. Pina
 * @since 03/06/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E06_ParallelStreamSum_Resuelto {
    public static void main(String[] args) {
        // Cuatro enteros 1..4 cuya suma funcional debe ser 10.
        List<Integer> numeros = List.of(1, 2, 3, 4, 5);
        // parallelStream reparte trabajo; reduce suma es asociativo y valido aqui.
        int sumaTotal = numeros.parallelStream().reduce(0, Integer::sum);
        // Muestra 15: suma 1+2+3+4+5 con reduce sobre stream paralelo.
        System.out.println(sumaTotal);
    }
}
