package ev2.ut4_colecciones.u02arraylistymapas.teoria;

import java.util.ArrayList;
import java.util.HashMap;
import java.util.HashSet;
import java.util.LinkedList;
import java.util.Scanner;

/**
 * Repaso ArrayList, Map, Set, LinkedList y array primitivo.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 13/12/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/agustinmarquez.dev">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class U12_Repaso {

    public static void demoArrayList() {
        ArrayList<String> lista;
        int indice;

        lista = new ArrayList<>();
        lista.add("Ana");
        lista.add("Luis");
        System.out.println("get(0)=" + lista.get(0));
        for (indice = 0; indice < lista.size(); indice++) {
            System.out.println(lista.get(indice));
        }
    }

    public static void demoHashMap() {
        HashMap<String, Integer> mapa;

        mapa = new HashMap<>();
        mapa.put("Java", 1);
        mapa.put("SQL", 2);
        System.out.println("Java -> " + mapa.get("Java"));
    }

    public static void demoHashSet() {
        HashSet<String> conjunto;

        conjunto = new HashSet<>();
        conjunto.add("rojo");
        conjunto.add("rojo");
        conjunto.add("azul");
        System.out.println(conjunto);
    }

    public static void demoLinkedList() {
        LinkedList<String> lista;

        lista = new LinkedList<>();
        lista.addFirst("primero");
        lista.addLast("ultimo");
        System.out.println("first=" + lista.getFirst() + " last=" + lista.getLast());
    }

    public static void demoArrayPrimitivo() {
        int[] numeros;
        int indice;

        numeros = new int[] { 10, 20, 30 };
        for (indice = 0; indice < numeros.length; indice++) {
            System.out.println(numeros[indice]);
        }
    }

    public static void main(String[] args) {
        Scanner teclado;
        int opcion;

        teclado = new Scanner(System.in);
        do {
            System.out.println("\n¡Opciones del menu!\n"
                    + "[1] - ArrayList\n"
                    + "[2] - HashMap\n"
                    + "[3] - HashSet\n"
                    + "[4] - LinkedList\n"
                    + "[5] - int[] primitivo\n"
                    + "[0] - Salir");
            System.out.print("Opcion: ");
            opcion = teclado.nextInt();
            switch (opcion) {
            case 1:
                demoArrayList();
                break;
            case 2:
                demoHashMap();
                break;
            case 3:
                demoHashSet();
                break;
            case 4:
                demoLinkedList();
                break;
            case 5:
                demoArrayPrimitivo();
                break;
            case 0:
                System.out.println("Hasta luego");
                break;
            default:
                System.out.println("Opcion no valida");
                break;
            }
        } while (opcion != 0);
    }
}
