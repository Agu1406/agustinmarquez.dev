package ev1.ut2_controlflujometodos.u04metodos.ejercicios.resueltos;

import java.util.Scanner;

/**
 * OBJETIVO: Crea el metodo boolean esBisiesto (divisible entre 4 y no entre 100, o divisible entre
 * 400), el metodo int diasDelAnio, que use esBisiesto, y el metodo void mostrarDias. En main lee
 * el anio.
 *
 * SOLUCIÓN: Cada metodo hace una sola cosa: decidir si es bisiesto, contar dias o mostrar.
 * diasDelAnio reutiliza esBisiesto.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E65_UnaResponsabilidadBisiesto_Resuelto {
    public static boolean esBisiesto(int anio) {
        return (anio % 4 == 0 && anio % 100 != 0) || anio % 400 == 0;
    }

    public static int diasDelAnio(int anio) {
        if (esBisiesto(anio)) {
            return 366;
        }
        return 365;
    }

    public static void mostrarDias(int anio, int dias) {
        System.out.println("El anio " + anio + " tiene " + dias + " dias");
    }

    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int anio;
        System.out.print("Anio: ");
        anio = teclado.nextInt();
        mostrarDias(anio, diasDelAnio(anio));
    }
}
