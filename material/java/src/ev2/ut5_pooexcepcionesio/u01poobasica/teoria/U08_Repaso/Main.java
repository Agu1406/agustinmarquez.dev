package ev2.ut5_pooexcepcionesio.u01poobasica.teoria.U08_Repaso;

import java.util.Scanner;

/**
 * Repaso Moto con menu.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 13/12/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/agustinmarquez.dev">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class Main {

    public static void main(String[] args) {
        Scanner teclado;
        int opcion;
        Moto moto1;
        Moto moto2;

        teclado = new Scanner(System.in);
        moto1 = new Moto("ABC123", "Kawasaki", "Daniel", 180);
        moto2 = new Moto("DF5432", "Yamaha", "Agustin", 120);

        do {
            System.out.println("\n¡Opciones del menu!\n"
                    + "[1] - Crear motos (mostrar)\n"
                    + "[2] - hacerRuido\n"
                    + "[3] - toString\n"
                    + "[0] - Salir");
            System.out.print("Opcion: ");
            opcion = teclado.nextInt();
            switch (opcion) {
            case 1:
                System.out.println("Motos en memoria:");
                System.out.println(moto1);
                System.out.println(moto2);
                break;
            case 2:
                moto1.hacerRuido();
                moto2.hacerRuido();
                break;
            case 3:
                System.out.println(moto1.toString());
                System.out.println(moto2.toString());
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