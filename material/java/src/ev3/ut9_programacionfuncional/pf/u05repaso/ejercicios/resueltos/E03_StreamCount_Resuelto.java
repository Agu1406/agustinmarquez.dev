package ev3.ut9_programacionfuncional.pf.u05repaso.ejercicios.resueltos;

// List.of fabrica listas inmutables de solo lectura, seguras como fuente de datos de prueba.
import java.util.List;

/**
 * OBJETIVO: Cuenta palabras con al menos 5 caracteres e imprime (programacion cumple).
 *
 * SOLUCIÓN: Solo "programacion" cumple >=5; imprime 1. Conceptos: count sobre {@code
 * Stream<String>}; filter por length; Repaso terminal no intermedio.
 * Salida al ejecutar main:
 * 1
 *
 * @author Agustin. A. Marquez. Pina
 * @since 03/06/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E03_StreamCount_Resuelto {
    public static void main(String[] args) {
        // Tres palabras de distinta longitud; solo programacion tiene >= 5 caracteres.
        List<String> palabras = List.of("sol", "programacion", "pf");
        // filter(length>=5).count() devuelve cuantas cadenas alcanzan cinco o mas letras.
        long c = palabras.stream().filter(texto -> texto.length() >= 5).count();
        // Muestra 1: una sola palabra (programacion) cumple el criterio de longitud.
        System.out.println(c);
    }
}
