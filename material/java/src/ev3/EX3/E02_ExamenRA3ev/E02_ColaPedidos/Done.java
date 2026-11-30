package ev3.EX3.E02_ExamenRA3ev.E02_ColaPedidos;

import java.util.LinkedList;
import java.util.Scanner;

/**
 * Ver enunciado.md E01 EX3.
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class Done {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        LinkedList<String> cola = new LinkedList<>();
        String linea = teclado.nextLine();
        while (!linea.equals("FIN")) {
            cola.addLast(linea);
            linea = teclado.nextLine();
        }
        while (!cola.isEmpty()) {
            System.out.println(cola.removeFirst());
        }
    }
}
