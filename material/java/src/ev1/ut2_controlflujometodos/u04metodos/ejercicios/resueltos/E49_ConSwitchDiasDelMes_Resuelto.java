package ev1.ut2_controlflujometodos.u04metodos.ejercicios.resueltos;

import java.util.Scanner;

/**
 * OBJETIVO: Crea el metodo int diasDelMes, que reciba el numero de mes (1 a 12) y devuelva sus
 * dias (febrero 28) o 0 si no es valido. Agrupa los meses con los mismos dias en el switch. En
 * main lee el mes.
 *
 * SOLUCIÓN: Varios case seguidos comparten el mismo return: 1, 3, 5, 7, 8, 10 y 12 tienen 31 dias;
 * 4, 6, 9 y 11 tienen 30.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E49_ConSwitchDiasDelMes_Resuelto {
    public static int diasDelMes(int mes) {
        switch (mes) {
            case 1:
            case 3:
            case 5:
            case 7:
            case 8:
            case 10:
            case 12:
                return 31;
            case 4:
            case 6:
            case 9:
            case 11:
                return 30;
            case 2:
                return 28;
            default:
                return 0;
        }
    }

    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int mes;
        System.out.print("Mes (1-12): ");
        mes = teclado.nextInt();
        System.out.println("Dias: " + diasDelMes(mes));
    }
}
