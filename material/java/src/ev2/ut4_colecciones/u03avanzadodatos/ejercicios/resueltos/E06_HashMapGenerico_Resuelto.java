package ev2.ut4_colecciones.u03avanzadodatos.ejercicios.resueltos;

import java.util.HashMap;
import java.util.Map;
import java.util.Scanner;

/**
 * OBJETIVO:Crea un HashMap<String, Integer> de stock. Pide por teclado tres productos con sus
 * unidades, guardalos y recorre el mapa mostrando cada clave y su valor.
 *
 * SOLUCIÓN:El mapa fija String como clave e Integer como valor. put guarda cada pareja y el
 * for-each sobre entrySet devuelve entradas ya tipadas, sin casteos.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/agustinmarquez.dev">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E06_HashMapGenerico_Resuelto {
    public static void main(String[] args) {
        Scanner teclado;
        HashMap<String, Integer> stock;
        teclado = new Scanner(System.in);
        stock = new HashMap<>();
        String producto;
        int unidades, contador;

        for (contador = 1; contador <= 3; contador++) {
            System.out.print("Producto " + contador + ": ");
            producto = teclado.nextLine();
            System.out.print("Unidades: ");
            unidades = Integer.parseInt(teclado.nextLine());
            stock.put(producto, unidades);
        }

        for (Map.Entry<String, Integer> entrada : stock.entrySet()) {
            System.out.println(entrada.getKey() + " -> " + entrada.getValue());
        }
    }
}
