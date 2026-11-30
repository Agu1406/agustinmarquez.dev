package ev3.ut9_programacionfuncional.pf.u03optional.ejercicios.resueltos;

// Function<T,R> transforma un valor en otro; base para compose, andThen y pipelines.
import java.util.function.Function;

/**
 * OBJETIVO: Define dup y masUno, compone con andThen, aplica a 5 e imprime (5*2+1=11).
 *
 * SOLUCIÓN: comp.apply(5) ejecuta 5*2+1 e imprime 11. Conceptos: Function.andThen encadenamiento;
 * Funciones pequenas reutilizables; compose es el orden inverso de andThen.
 * Salida al ejecutar main:
 * 11
 *
 * @author Agustin. A. Marquez. Pina
 * @since 03/06/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E06_AndThenCompose_Resuelto {
    public static void main(String[] args) {
        // Function dup: transformacion pura que escala cualquier entero al doble.
        Function<Integer, Integer> duplicar = valor -> valor * 2;
        // Function f incrementa; en compose se aplicara despues de g.
        Function<Integer, Integer> masUno = valor -> valor + 1;
        // andThen encadena: apply(5) ejecuta dup(5)=10 y luego masUno(10)=11.
        Function<Integer, Integer> comp = duplicar.andThen(masUno);
        // comp.apply(5) recorre la composicion completa e imprime 11 en consola.
        System.out.println(comp.apply(5));
    }
}
