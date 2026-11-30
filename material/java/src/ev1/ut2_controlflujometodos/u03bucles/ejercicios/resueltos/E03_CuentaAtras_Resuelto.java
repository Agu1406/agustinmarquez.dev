package ev1.ut2_controlflujometodos.u03bucles.ejercicios.resueltos;

/**
 * OBJETIVO: Usa un while para mostrar una cuenta atras del 10 al 1, uno por linea.
 *
 *
 * SOLUCIÓN: numero empieza en 10. Se imprime y se resta 1 mientras sea mayor o igual que 1.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 29/04/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */

public class E03_CuentaAtras_Resuelto {
    public static void main(String[] args) {
        int numero = 10;
        while (numero >= 1) {
            System.out.println(numero);
            numero--;
        }
    }
}
