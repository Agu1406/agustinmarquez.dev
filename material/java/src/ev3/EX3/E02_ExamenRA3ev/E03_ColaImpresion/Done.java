package ev3.EX3.E02_ExamenRA3ev.E03_ColaImpresion;
import java.util.ArrayDeque;
import java.util.Iterator;
import java.util.Map;
import java.util.Queue;
import java.util.Scanner;
import java.util.TreeMap;
/**
 * Cola — resuelto.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/agustinmarquez.dev">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class Done {
    public static void main(String[] args) {
        Scanner teclado;
        Queue<Trabajo> cola;
        Map<String, Integer> impresas;
        String linea;
        teclado = new Scanner(System.in);
        cola = new ArrayDeque<>();
        impresas = new TreeMap<>();
        linea = teclado.nextLine();
        String[] partes;

        while (!linea.equals("FIN")) {
            partes = linea.split(" ");
            if (partes[0].equals("ENVIAR")) {
                cola.add(new Trabajo(partes[1], Integer.parseInt(partes[2])));
            } else if (partes[0].equals("IMPRIMIR")) {
                Trabajo trabajo = cola.poll();
                if (trabajo == null) {
                    System.out.println("Cola vacía");
                } else {
                    System.out.println("Imprimiendo: " + trabajo.getUsuario() + " (" + trabajo.getPaginas() + " págs.)");
                    Integer prev = impresas.get(trabajo.getUsuario());
                    impresas.put(trabajo.getUsuario(), (prev == null ? 0 : prev) + trabajo.getPaginas());
                }
            } else if (partes[0].equals("CANCELAR")) {
                int cancelados = 0;
                Iterator<Trabajo> it = cola.iterator();
                while (it.hasNext()) {
                    if (it.next().getUsuario().equals(partes[1])) {
                        it.remove();
                        cancelados++;
                    }
                }
                System.out.println("Cancelados: " + cancelados + " de " + partes[1]);
            }
            linea = teclado.nextLine();
        }

        System.out.println("Pendientes: " + cola.size());
        if (impresas.isEmpty()) {
            System.out.println("Páginas impresas: ninguna");
        } else {
            System.out.println("Páginas impresas:");
            for (Map.Entry<String, Integer> e : impresas.entrySet()) {
                System.out.println("- " + e.getKey() + ": " + e.getValue());
            }
        }
    }
}
