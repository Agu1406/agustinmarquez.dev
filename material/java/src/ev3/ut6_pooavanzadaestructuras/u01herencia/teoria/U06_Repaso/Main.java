package ev3.ut6_pooavanzadaestructuras.u01herencia.teoria.U06_Repaso;

import java.util.Scanner;

/**
 * Teoria: repaso del subtema herencia (UT6 u01).
 *
 * OBJETIVO: repasar con un menu ({@code boolean continuar}, {@code do-while} y
 * {@code switch}) extends, constructores con {@code super}, {@code @Override},
 * {@code protected} (via {@code toString}/raza) y la jerarquia Animal / Perro / Gato.
 *
 * Practica: {@code E10_RepasoHerencia}. Despues: u02polimorfismo.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 14/12/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/agustinmarquez.dev">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class Main {

    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        boolean continuar;
        int opcion;
        String linea;

        continuar = true;
        do {
            System.out.println("\n¡Opciones del menu!");
            System.out.println("[1] - Extends (Animal generico)");
            System.out.println("[2] - Super + Perro con raza");
            System.out.println("[3] - Override (sonidos)");
            System.out.println("[4] - toString de la jerarquia");
            System.out.println("[0] - Salir");
            System.out.print("Opcion --> ");
            linea = teclado.nextLine().trim();
            try {
                opcion = Integer.parseInt(linea);
            } catch (NumberFormatException e) {
                System.out.println("Escribe un numero de opcion.");
                continue;
            }
            switch (opcion) {
                case 1:
                    demoExtends();
                    break;
                case 2:
                    demoSuper();
                    break;
                case 3:
                    demoOverride();
                    break;
                case 4:
                    demoToString();
                    break;
                case 0:
                    continuar = false;
                    break;
                default:
                    System.out.println("Opcion no valida.");
                    break;
            }
        } while (continuar);
    }

    private static void demoExtends() {
        Animal generico;

        generico = new Animal("Criatura");
        System.out.println(generico.getNombre());
        generico.hacerSonido();
    }

    private static void demoSuper() {
        Perro rex;

        rex = new Perro("Rex", "Pastor aleman");
        System.out.println(rex.getNombre() + " / " + rex.getRaza());
    }

    private static void demoOverride() {
        Perro rex;
        Gato michi;

        rex = new Perro("Rex");
        michi = new Gato("Michi");
        rex.hacerSonido();
        michi.hacerSonido();
    }

    private static void demoToString() {
        Animal generico;
        Perro luna;
        Gato michi;

        generico = new Animal("Criatura");
        luna = new Perro("Luna");
        michi = new Gato("Michi");
        System.out.println(generico);
        System.out.println(luna);
        System.out.println(michi);
    }
}
