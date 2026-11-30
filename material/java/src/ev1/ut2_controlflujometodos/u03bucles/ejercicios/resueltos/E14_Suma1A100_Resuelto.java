package ev1.ut2_controlflujometodos.u03bucles.ejercicios.resueltos;

/**
 * OBJETIVO: Usa un do-while para sumar los numeros del 1 al 100 y muestra Suma: con el resultado.
 *
 *
 * SOLUCIÓN: Se suma numero y luego numero avanza. La condicion se mira al final. El total es 5050.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 29/04/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */

public class E14_Suma1A100_Resuelto {
    public static void main(String[] args) {
        int numero = 1;
        int suma = 0;
        do {
            suma += numero;
            numero++;
        } while (numero <= 100);
        System.out.println("Suma: " + suma);
    }
}
