package ev3.EX3.E01_ExamenRA3ev.E04_AgendaMap;

import java.util.HashMap;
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
        HashMap<String, String> agenda = new HashMap<>();
        int opcion = teclado.nextInt();
        teclado.nextLine();
        while (opcion != 0) {
            if (opcion == 1) {
                String nombre = teclado.nextLine();
                String telefono = teclado.nextLine();
                agenda.put(nombre, telefono);
            } else if (opcion == 2) {
                String nombre = teclado.nextLine();
                if (agenda.containsKey(nombre)) {
                    System.out.println(agenda.get(nombre));
                } else {
                    System.out.println("No encontrado");
                }
            }
            opcion = teclado.nextInt();
            teclado.nextLine();
        }
    }
}
