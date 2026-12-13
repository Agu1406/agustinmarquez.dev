package ev1.ut2_controlflujometodos.u02condicionales.teoria;

import java.util.Scanner;

/**
 * Repaso de condicionales con menu {@code do-while}.
 *
 * Objetivo: practicar if, if-else, switch clasico y switch expresion en un solo programa.
 * Cada opcion delega en un metodo.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 13/12/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/agustinmarquez.dev">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class U05_Repaso {

    public static void demoIfNota() {
        int nota;

        nota = 6;
        if (nota >= 5) {
            System.out.println("Nota " + nota + ": aprobado");
        } else {
            System.out.println("Nota " + nota + ": suspenso");
        }
    }

    public static void demoIfElseEdad() {
        int edad;

        edad = 20;
        if (edad >= 18) {
            System.out.println("Edad " + edad + ": mayor de edad");
        } else {
            System.out.println("Edad " + edad + ": menor de edad");
        }
    }

    public static void demoSwitchDia() {
        int dia;

        dia = 3;
        switch (dia) {
        case 1:
            System.out.println("Lunes");
            break;
        case 2:
            System.out.println("Martes");
            break;
        case 3:
            System.out.println("Miercoles");
            break;
        default:
            System.out.println("Otro dia de la semana");
            break;
        }
    }

    public static void demoSwitchMes() {
        int mes;
        int dias;

        mes = 4;
        dias = switch (mes) {
        case 2 -> 28;
        case 4, 6, 9, 11 -> 30;
        default -> 31;
        };
        System.out.println("Mes " + mes + " tiene " + dias + " dias");
    }

    public static void mostrarMenu() {
        System.out.println("\n¡Opciones del menu!\n"
                + "[1] - If con nota\n"
                + "[2] - If-else con edad\n"
                + "[3] - Switch int dia de la semana\n"
                + "[4] - Switch expresion dias del mes\n"
                + "[0] - Salir");
    }

    public static void main(String[] args) {
        Scanner teclado;
        int opcion;

        teclado = new Scanner(System.in);
        do {
            mostrarMenu();
            System.out.print("Opcion: ");
            opcion = teclado.nextInt();
            switch (opcion) {
            case 1:
                demoIfNota();
                break;
            case 2:
                demoIfElseEdad();
                break;
            case 3:
                demoSwitchDia();
                break;
            case 4:
                demoSwitchMes();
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