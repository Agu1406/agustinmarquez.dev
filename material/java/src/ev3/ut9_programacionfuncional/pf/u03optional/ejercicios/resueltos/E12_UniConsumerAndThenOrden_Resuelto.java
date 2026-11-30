package ev3.ut9_programacionfuncional.pf.u03optional.ejercicios.resueltos;

// Consumer
import java.util.function.Consumer;

/**
 * OBJETIVO: Orden importa en Consumer.andThen. print con prefijo y upper; comparar orden. Origen:
 * TPP Hoja3 ej.4.
 *
 * SOLUCIÓN: Orden importa en Consumer.andThen.
 * Salida al ejecutar main:
 * (dos salidas distintas)
 *
 * @author Agustin. A. Marquez. Pina
 * @since 03/06/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E12_UniConsumerAndThenOrden_Resuelto {
    public static void main(String[] args) {
        // print
        java.util.function.Consumer<String> print = s -> System.out.print("<<" + s + ">>");
        // upper
        java.util.function.Consumer<String> upper = s -> System.out.println(s.toUpperCase());
        // dato
        String texto = "hola";
        // cabecera
        System.out.println("printThenUpper:");
        // orden1
        print.andThen(upper).accept(texto);
        // cabecera2
        System.out.println("upperThenPrint:");
        // orden2
        upper.andThen(print).accept(texto);
    }
}
