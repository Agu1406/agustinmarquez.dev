package ev1.ut2_controlflujometodos.u01operadoresybasicos.ejercicios.resueltos;

import java.util.Scanner;

/**
 * <p><b>OBJETIVO:</b> Lee un número de horas por teclado y muéstralo como días completos
 * y horas sobrantes usando {@code /} y {@code %}.</p>
 *
 * <br>
 *
 * <p><b>SOLUCIÓN:</b> {@code dias = horas / 24} y {@code sobrantes = horas % 24}.
 * Con 47 sale 1 día y 23 horas.</p>
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://www.agustinmarquez.dev">Sitio web</a>
 */
public class E28_HorasEnDias_Resuelto {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int horasTotales;
        int dias;
        int horasSobrantes;

        System.out.print("Horas: ");
        horasTotales = teclado.nextInt();
        dias = horasTotales / 24;
        horasSobrantes = horasTotales % 24;
        System.out.println(horasTotales + " horas = " + dias + " dias y " + horasSobrantes + " horas");
    }
}
