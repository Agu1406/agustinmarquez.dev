package ev1.ut2_controlflujometodos.u01operadoresybasicos.ejercicios.resueltos;

import java.util.Random;

/**
 * <p><b>OBJETIVO:</b> Tira tres dados con un {@code Random} de semilla fija 12345
 * y un dado más con un {@code Random} sin semilla. Muestra los cuatro.</p>
 *
 * <br>
 *
 * <p><b>SOLUCIÓN:</b> {@code 1 + aleatorio.nextInt(6)} da un valor entre 1 y 6. Con semilla fija
 * la serie se repite en cada ejecución (con 12345 salen 2, 5 y 4); sin semilla cambia.</p>
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://www.agustinmarquez.dev">Sitio web</a>
 */
public class E48_DadoAleatorio_Resuelto {
    public static void main(String[] args) {
        Random fijo = new Random(12345);
        Random variable = new Random();
        int dado1;
        int dado2;
        int dado3;
        int dado4;

        dado1 = 1 + fijo.nextInt(6);
        dado2 = 1 + fijo.nextInt(6);
        dado3 = 1 + fijo.nextInt(6);
        dado4 = 1 + variable.nextInt(6);
        System.out.println(dado1 + " " + dado2 + " " + dado3);
        System.out.println(dado4);
    }
}
