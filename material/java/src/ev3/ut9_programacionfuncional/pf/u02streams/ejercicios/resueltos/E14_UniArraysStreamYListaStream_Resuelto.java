package ev3.ut9_programacionfuncional.pf.u02streams.ejercicios.resueltos;

// stream array
import java.util.Arrays;
// lista nombres
import java.util.List;

/**
 * OBJETIVO: Crear IntStream y Stream desde array y lista. forEach en ambos. Origen: TPP Hoja2
 * bloque2 ej.1.
 *
 * SOLUCIÓN: Crear IntStream y Stream desde array y lista.
 * Salida al ejecutar main:
 * (numeros y nombres)
 *
 * @author Agustin. A. Marquez. Pina
 * @since 03/06/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E14_UniArraysStreamYListaStream_Resuelto {
    public static void main(String[] args) {
        // array
        int[] datos = {1, 2, 3, 4, 5};
        // lista
        java.util.List<String> nombres = java.util.List.of("Ana", "Luis", "Bea");
        // titulo
        System.out.println("Stream desde array:");
        // int stream
        java.util.Arrays.stream(datos).forEach(n -> System.out.println(n));
        // titulo2
        System.out.println("Stream desde lista:");
        // string stream
        nombres.stream().forEach(n -> System.out.println(n));
    }
}
