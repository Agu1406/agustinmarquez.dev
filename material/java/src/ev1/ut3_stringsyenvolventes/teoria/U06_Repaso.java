package ev1.ut3_stringsyenvolventes.teoria;

import java.util.Scanner;

/**
 * Repaso strings y envolventes con menu.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 13/12/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/agustinmarquez.dev">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class U06_Repaso {

    public static void demoInmutabilidad() {
        String base;
        String otra;

        base = "Hola";
        otra = base.concat(" mundo");
        System.out.println("base intacta: " + base + " otra: " + otra);
    }

    public static void demoMetodosString() {
        String texto;

        texto = "Programacion";
        System.out.println("length: " + texto.length());
        System.out.println("substring(0,7): " + texto.substring(0, 7));
        System.out.println("contains("gram"): " + texto.contains("gram"));
    }

    public static void demoStringBuilder() {
        StringBuilder buffer;

        buffer = new StringBuilder();
        buffer.append("a").append("b").append("c");
        System.out.println(buffer.toString());
    }

    public static void demoEnvolventes() {
        int valor;

        valor = Integer.parseInt("25");
        System.out.println("parseInt: " + valor);
    }

    public static void demoEquals() {
        String a;
        String b;

        a = "Java";
        b = new String("Java");
        System.out.println("equals: " + a.equals(b));
        System.out.println("==: " + (a == b));
    }

    public static void main(String[] args) {
        Scanner teclado;
        int opcion;

        teclado = new Scanner(System.in);
        do {
            System.out.println("\n¡Opciones del menu!\n"
                    + "[1] - Inmutabilidad\n"
                    + "[2] - Metodos String\n"
                    + "[3] - StringBuilder\n"
                    + "[4] - Envolventes parseInt\n"
                    + "[5] - equals\n"
                    + "[0] - Salir");
            System.out.print("Opcion: ");
            opcion = teclado.nextInt();
            switch (opcion) {
            case 1:
                demoInmutabilidad();
                break;
            case 2:
                demoMetodosString();
                break;
            case 3:
                demoStringBuilder();
                break;
            case 4:
                demoEnvolventes();
                break;
            case 5:
                demoEquals();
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
