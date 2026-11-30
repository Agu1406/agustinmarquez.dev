package ev3.ut9_programacionfuncional.pf.u02streams.ejercicios.resueltos;

// List.of fabrica listas inmutables de solo lectura, seguras como fuente de datos de prueba.
import java.util.List;

/**
 * OBJETIVO: Cuenta cuantos enteros de la lista son estrictamente mayores que 5 e imprime el total.
 *
 * SOLUCIÓN: Filtra valores > 5 de [2,6,9,4,7], cuenta tres elementos e imprime. Conceptos: Terminal
 * count(); filter numerico; Tipo long del conteo.
 * Salida al ejecutar main:
 * 3
 *
 * @author Agustin. A. Marquez. Pina
 * @since 03/06/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E04_CountMayorQueCinco_Resuelto {
    public static void main(String[] args) {
        // Mezcla de valores; algunos superan 5 y seran contados por el filter.
        List<Integer> numeros = List.of(2, 6, 9, 4, 7);
        // filter(>5) + count() devuelve long sin crear lista intermedia.
        long cant = numeros.stream().filter(numero -> numero > 5).count();
        // Muestra 3: hay tres valores (6, 9, 7) estrictamente mayores que cinco.
        System.out.println(cant);
    }
}
