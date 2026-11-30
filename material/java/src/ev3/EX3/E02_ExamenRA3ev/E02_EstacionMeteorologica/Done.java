package ev3.EX3.E02_ExamenRA3ev.E02_EstacionMeteorologica;
import java.io.DataInputStream;
import java.io.DataOutputStream;
import java.io.EOFException;
import java.io.FileInputStream;
import java.io.FileOutputStream;
import java.io.IOException;
import java.util.Locale;
import java.util.Scanner;
/**
 * Estación — resuelto.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class Done {
    static void comprobar(int hora, double temperatura) throws MedidaException {
        if (hora < 0 || hora > 23) {
            throw new MedidaException("Hora fuera de rango: " + hora);
        }
        if (temperatura < -50 || temperatura > 60) {
            throw new MedidaException("Temperatura imposible: " + temperatura);
        }
    }

    public static void main(String[] args) throws IOException {
        Scanner teclado = new Scanner(System.in);
        teclado.useLocale(Locale.US);
        int cantidad = teclado.nextInt();
        int validas = 0;
        int indice = 0;
        int hora;
        double temperatura;

        try (DataOutputStream salida = new DataOutputStream(new FileOutputStream("medidas.dat"))) {
            while (indice < cantidad) {
                hora = teclado.nextInt();
                temperatura = teclado.nextDouble();
                try {
                    comprobar(hora, temperatura);
                    salida.writeInt(hora);
                    salida.writeDouble(temperatura);
                    validas++;
                } catch (MedidaException error) {
                    System.out.println("Descartada: " + error.getMessage());
                }
                indice++;
            }
        }

        if (validas == 0) {
            System.out.println("Sin medidas");
            return;
        }

        int medidas = 0;
        double suma = 0;
        double maxima = Double.NEGATIVE_INFINITY;
        double minima = Double.POSITIVE_INFINITY;
        int horaMax = 0;
        int horaMin = 0;
        try (DataInputStream entrada = new DataInputStream(new FileInputStream("medidas.dat"))) {
            while (true) {
                try {
                    hora = entrada.readInt();
                    temperatura = entrada.readDouble();
                    suma += temperatura;
                    if (temperatura > maxima) {
                        maxima = temperatura;
                        horaMax = hora;
                    }
                    if (temperatura < minima) {
                        minima = temperatura;
                        horaMin = hora;
                    }
                    medidas++;
                } catch (EOFException fin) {
                    break;
                }
            }
        }
        System.out.println("Medidas: " + medidas);
        System.out.printf(Locale.US, "Máxima: %.1f grados a las %d h%n", maxima, horaMax);
        System.out.printf(Locale.US, "Mínima: %.1f grados a las %d h%n", minima, horaMin);
        System.out.printf(Locale.US, "Media: %.1f grados%n", suma / medidas);
    }
}
