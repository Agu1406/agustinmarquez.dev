package ev2.EX2.E12_ExamenRA246.E01_TemperaturasSala;

import java.util.Locale;
import java.util.Scanner;

/**
 * Temperaturas — resuelto.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 05/12/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class Done {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        teclado.useLocale(Locale.US);
        double[][] sala = new double[3][7];
        int sensor;
        int dia;
        double suma;
        double maxima = -1000;
        int sensorMax = 1;
        int diaMax = 1;
        int bajo18 = 0;

        sensor = 0;
        while (sensor < 3) {
            dia = 0;
            while (dia < 7) {
                sala[sensor][dia] = teclado.nextDouble();
                dia++;
            }
            sensor++;
        }

        sensor = 0;
        while (sensor < 3) {
            suma = 0;
            dia = 0;
            while (dia < 7) {
                suma += sala[sensor][dia];
                if (sala[sensor][dia] > maxima) {
                    maxima = sala[sensor][dia];
                    sensorMax = sensor + 1;
                    diaMax = dia + 1;
                }
                if (sala[sensor][dia] < 18.0) {
                    bajo18++;
                }
                dia++;
            }
            System.out.printf(Locale.US, "Media sensor %d: %.1f%n", sensor + 1, suma / 7.0);
            sensor++;
        }
        System.out.printf(Locale.US, "Máxima: %.1f en sensor %d día %d%n", maxima, sensorMax, diaMax);
        System.out.println("Días bajo 18.0: " + bajo18);
    }
}
