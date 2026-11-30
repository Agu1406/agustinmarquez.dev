package ev3.EX3.E01_ExamenRA3ev.E02_InventarioLista;

import java.util.ArrayList;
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
        ArrayList<String> productos = new ArrayList<>();
        String linea = teclado.nextLine();
        while (!linea.equals("FIN")) {
            productos.add(linea);
            linea = teclado.nextLine();
        }
        if (productos.isEmpty()) {
            System.out.println("Inventario vacio");
            return;
        }
        System.out.println("Tamano: " + productos.size());
        int indice = 0;
        while (indice < productos.size()) {
            System.out.println(productos.get(indice));
            indice++;
        }
    }
}
