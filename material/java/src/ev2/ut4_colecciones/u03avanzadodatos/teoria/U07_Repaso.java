package ev2.ut4_colecciones.u03avanzadodatos.teoria;

import java.util.ArrayList;
import java.util.List;
import java.util.Scanner;
import java.util.regex.Pattern;

/**
 * Repaso genericos y regex con menu.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 13/12/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/agustinmarquez.dev">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class U07_Repaso {

    static class Caja<T> {
        private T valor;

        void guardar(T v) {
            valor = v;
        }

        T obtener() {
            return valor;
        }
    }

    static <T> void mostrar(List<T> lista) {
        int indice;

        for (indice = 0; indice < lista.size(); indice++) {
            System.out.println(lista.get(indice));
        }
    }

    public static void demoCaja() {
        Caja<String> caja;

        caja = new Caja<>();
        caja.guardar("DAM");
        System.out.println(caja.obtener());
    }

    public static void demoMetodoGenerico() {
        List<String> datos;

        datos = new ArrayList<>();
        datos.add("uno");
        datos.add("dos");
        mostrar(datos);
    }

    public static void demoMatches() {
        System.out.println(Pattern.matches("\\d{3}", "123"));
    }

    public static void demoFind() {
        String texto;

        texto = "a1b22c";
        System.out.println(texto.replaceAll("\\d+", "#"));
    }

    public static void main(String[] args) {
        Scanner teclado;
        int opcion;

        teclado = new Scanner(System.in);
        do {
            System.out.println("\n¡Opciones del menu!\n"
                    + "[1] - Caja generica\n"
                    + "[2] - Metodo generico\n"
                    + "[3] - matches\n"
                    + "[4] - find/replace\n"
                    + "[0] - Salir");
            System.out.print("Opcion: ");
            opcion = teclado.nextInt();
            switch (opcion) {
            case 1:
                demoCaja();
                break;
            case 2:
                demoMetodoGenerico();
                break;
            case 3:
                demoMatches();
                break;
            case 4:
                demoFind();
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
