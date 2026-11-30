package ev1.ut2_controlflujometodos.u03bucles.ejercicios.resueltos;

/**
 * OBJETIVO: Usa un while para mostrar los numeros pares del 2 al 20, uno por linea.
 *
 *
 * SOLUCIÓN: numero empieza en 2 y suma 2 en cada vuelta, hasta 20.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 29/04/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */

public class E02_Pares2A20_Resuelto {
    public static void main(String[] args) {
        int numero = 2;
        while (numero <= 20) {
            System.out.println(numero);
            numero += 2;
        }
    }
}
