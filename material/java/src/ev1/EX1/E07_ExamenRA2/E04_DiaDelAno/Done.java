package ev1.EX1.E07_ExamenRA2.E04_DiaDelAno;
import java.util.Scanner;
/**
 * Día del año — resuelto.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class Done {
    static boolean esBisiesto(int anio) {
        return (anio % 4 == 0 && anio % 100 != 0) || (anio % 400 == 0);
    }

    static int diasDelMes(int mes, int anio) {
        if (mes == 1 || mes == 3 || mes == 5 || mes == 7 || mes == 8 || mes == 10 || mes == 12) {
            return 31;
        }
        if (mes == 4 || mes == 6 || mes == 9 || mes == 11) {
            return 30;
        }
        if (mes == 2) {
            if (esBisiesto(anio)) {
                return 29;
            }
            return 28;
        }
        return 0;
    }

    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int dia = teclado.nextInt();
        int mes = teclado.nextInt();
        int anio = teclado.nextInt();
        int diaDelAno = 0;
        int mesActual = 1;
        int totalAnio;

        if (mes < 1 || mes > 12 || dia < 1 || dia > diasDelMes(mes, anio)) {
            System.out.println("Fecha no válida");
            return;
        }

        while (mesActual < mes) {
            diaDelAno += diasDelMes(mesActual, anio);
            mesActual++;
        }
        diaDelAno += dia;
        totalAnio = esBisiesto(anio) ? 366 : 365;
        System.out.println("Día del año: " + diaDelAno);
        System.out.println("Días hasta fin de año: " + (totalAnio - diaDelAno));
    }
}
