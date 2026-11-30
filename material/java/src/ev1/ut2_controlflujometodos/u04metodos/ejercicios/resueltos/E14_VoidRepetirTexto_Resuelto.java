package ev1.ut2_controlflujometodos.u04metodos.ejercicios.resueltos;

import java.util.Scanner;

/**
 * OBJETIVO: Crea el metodo void repetirTexto, que reciba un String y un int veces, e imprima el
 * texto tantas veces como indique el entero usando un while. En main lee los dos datos.
 *
 * SOLUCIÓN: Un contador empieza en 0 y el while se repite mientras sea menor que veces. El metodo
 * no devuelve nada.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E14_VoidRepetirTexto_Resuelto {
    public static void repetirTexto(String texto, int veces) {
        int contador;
        contador = 0;
        while (contador < veces) {
            System.out.println(texto);
            contador++;
        }
    }

    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        String texto;
        int veces;
        System.out.print("Texto: ");
        texto = teclado.nextLine();
        System.out.print("Veces: ");
        veces = teclado.nextInt();
        repetirTexto(texto, veces);
    }
}
