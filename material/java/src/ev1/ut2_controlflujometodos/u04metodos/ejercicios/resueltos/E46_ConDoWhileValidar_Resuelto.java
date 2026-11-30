package ev1.ut2_controlflujometodos.u04metodos.ejercicios.resueltos;

import java.util.Scanner;

/**
 * OBJETIVO: Crea el metodo int leerNotaValida, que reciba el Scanner y pida una nota hasta que
 * este entre 0 y 10, y la devuelva. En main llama al metodo e imprime la nota aceptada.
 *
 * SOLUCIÓN: El do-while pide el dato al menos una vez y repite mientras sea invalido. El Scanner
 * se pasa como argumento y no se cierra.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E46_ConDoWhileValidar_Resuelto {
    public static int leerNotaValida(Scanner teclado) {
        int nota;
        do {
            System.out.print("Nota (0-10): ");
            nota = teclado.nextInt();
        } while (nota < 0 || nota > 10);
        return nota;
    }

    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int nota;
        nota = leerNotaValida(teclado);
        System.out.println("Nota aceptada: " + nota);
    }
}
