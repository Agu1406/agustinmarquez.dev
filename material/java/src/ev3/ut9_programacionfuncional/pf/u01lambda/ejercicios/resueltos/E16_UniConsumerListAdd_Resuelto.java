package ev3.ut9_programacionfuncional.pf.u01lambda.ejercicios.resueltos;

// lista mutable
import java.util.ArrayList;
// List.of no usado aqui
import java.util.List;
// Consumer
import java.util.function.Consumer;

/**
 * OBJETIVO: words::add como Consumer que muta la lista. Anadir alfa, beta, gamma; imprimir lista.
 * Origen: TPP Hoja2 ej.6.
 *
 * SOLUCIÓN: words::add como Consumer que muta la lista.
 * Salida al ejecutar main:
 * [alfa, beta, gamma]
 *
 * @author Agustin. A. Marquez. Pina
 * @since 03/06/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E16_UniConsumerListAdd_Resuelto {
    public static void main(String[] args) {
        // lista vacia
        java.util.ArrayList<String> palabras = new java.util.ArrayList<>();
        // referencia add
        java.util.function.Consumer<String> ref = palabras::add;
        // lambda add
        java.util.function.Consumer<String> lam = p -> palabras.add(p);
        // tres adds
        ref.accept("alfa"); lam.accept("beta"); ref.accept("gamma");
        // resultado
        System.out.println(palabras);
    }
}
