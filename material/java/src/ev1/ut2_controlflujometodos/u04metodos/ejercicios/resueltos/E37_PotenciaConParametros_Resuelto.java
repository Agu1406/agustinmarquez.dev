package ev1.ut2_controlflujometodos.u04metodos.ejercicios.resueltos;

import java.util.Scanner;

/**
 * OBJETIVO: Crea el metodo double potencia, que reciba una base double y un exponente int (mayor o
 * igual que 0) y devuelva la potencia multiplicando con un for. En main lee ambos datos.
 *
 * SOLUCIÓN: El acumulador empieza en 1 y se multiplica por la base tantas veces como indique el
 * exponente.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E37_PotenciaConParametros_Resuelto {
    public static double potencia(double base, int exponente) {
        double resultado;
        int contador;
        resultado = 1;
        for (contador = 0; contador < exponente; contador++) {
            resultado = resultado * base;
        }
        return resultado;
    }

    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        double base;
        int exponente;
        System.out.print("Base: ");
        base = teclado.nextDouble();
        System.out.print("Exponente: ");
        exponente = teclado.nextInt();
        System.out.println("Resultado: " + potencia(base, exponente));
    }
}
