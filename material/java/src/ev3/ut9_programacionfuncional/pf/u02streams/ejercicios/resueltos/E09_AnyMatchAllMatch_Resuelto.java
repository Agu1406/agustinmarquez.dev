package ev3.ut9_programacionfuncional.pf.u02streams.ejercicios.resueltos;

// List.of fabrica listas inmutables de solo lectura, seguras como fuente de datos de prueba.
import java.util.List;

/**
 * OBJETIVO: Sobre la lista dada, imprime si todos son pares (allMatch) y si alguno es > 10
 * (anyMatch).
 *
 * SOLUCIÓN: Comprueba todos pares (true) y existencia de > 10 (false) e imprime ambos. Conceptos:
 * allMatch short-circuit en fallo; anyMatch short-circuit en exito; Terminales booleanas.
 * Salida al ejecutar main:
 * true
 * false
 *
 * @author Agustin. A. Marquez. Pina
 * @since 03/06/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E09_AnyMatchAllMatch_Resuelto {
    public static void main(String[] args) {
        // Todos los elementos son pares; allMatch deberia ser true, anyMatch(>10) false.
        List<Integer> numeros = List.of(2, 4, 6, 8);
        // allMatch comprueba condicion en TODOS; short-circuit al primer fallo.
        boolean todosPares = numeros.stream().allMatch(numero -> numero % 2 == 0);
        // anyMatch busca al menos un elemento >10; aqui ninguno cumple.
        boolean algunoGrande = numeros.stream().anyMatch(numero -> numero > 10);
        // Imprime true porque 2,4,6,8 son todos divisibles por dos.
        System.out.println(todosPares);
        // Imprime false porque ningun elemento supera 10 en esta lista.
        System.out.println(algunoGrande);
    }
}
