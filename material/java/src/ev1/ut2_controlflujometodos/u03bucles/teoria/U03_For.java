package ev1.ut2_controlflujometodos.u03bucles.teoria;

/**
 * Teoria: bucle {@code for} en Java.
 *
 * Objetivo: entender la sintaxis y el uso del {@code for} cuando conoces
 * de antemano cuantas veces debe repetirse un bloque.
 *
 * El {@code for} agrupa en una sola linea:
 * 
 *   - Inicializacion - suele declarar el contador (ej. {@code int numero = 0}).
 *   - Condicion - se evalua antes de cada vuelta; si es falsa, el bucle termina.
 *   - Actualizacion - se ejecuta al final de cada vuelta (ej. {@code numero++}).
 * 
 *
 * Sintaxis:
 * {@code
 * for (inicializacion; condicion; actualizacion) {
 *     // cuerpo del bucle
 * }
 * }
 *
 * Ejemplos tipicos: recorrer un rango de numeros, tablas de multiplicar, sumar acumuladores.
 * Practica en {@code ejercicios/pendientes} y {@code ejercicios/resueltos}, del E21 al E30.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 02/06/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class U03_For {

    public static void main(String[] args) {
        System.out.println("--- for: del 1 al 5 ---");
        for (int numero = 1; numero <= 5; numero++) {
            System.out.println(numero);
        }

        System.out.println("--- for: pares del 2 al 10 ---");
        for (int numero = 2; numero <= 10; numero += 2) {
            System.out.println(numero);
        }

        System.out.println("--- for: cuenta atras 5 a 1 ---");
        for (int numero = 5; numero >= 1; numero--) {
            System.out.println(numero);
        }
    }
}
