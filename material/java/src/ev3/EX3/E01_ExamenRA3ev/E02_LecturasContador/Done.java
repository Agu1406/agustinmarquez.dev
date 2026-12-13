package ev3.EX3.E01_ExamenRA3ev.E02_LecturasContador;
import java.io.BufferedReader;
import java.io.FileReader;
import java.io.FileWriter;
import java.io.IOException;
import java.io.PrintWriter;
import java.util.ArrayList;
import java.util.List;
import java.util.Scanner;
/**
 * Lecturas — resuelto.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/agustinmarquez.dev">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class Done {
    public static void main(String[] args) throws IOException {
        Scanner teclado;
        List<String> validas;
        int ultima;
        String linea;
        teclado = new Scanner(System.in);
        validas = new ArrayList<>();
        ultima = -1, lectura;
        linea = teclado.nextLine();
        String[] partes;

        while (!linea.equals("FIN")) {
            partes = linea.split(";");
            if (partes.length != 2) {
                System.out.println("Línea no válida: " + linea);
            } else {
                try {
                    lectura = Integer.parseInt(partes[1].trim());
                    if (ultima >= 0 && lectura < ultima) {
                        throw new LecturaException("La lectura baja de " + ultima + " a " + lectura);
                    }
                    validas.add(linea);
                    ultima = lectura;
                } catch (NumberFormatException error) {
                    System.out.println("Línea no válida: " + linea);
                } catch (LecturaException error) {
                    System.out.println("Error: " + error.getMessage());
                }
            }
            linea = teclado.nextLine();
        }

        try (PrintWriter escritor = new PrintWriter(new FileWriter("lecturas.txt"))) {
            for (String valida : validas) {
                escritor.println(valida);
            }
        }

        if (validas.size() < 2) {
            System.out.println("Faltan lecturas");
            return;
        }

        List<Integer> valores = new ArrayList<>();
        List<String> fechas = new ArrayList<>();
        try (BufferedReader lector = new BufferedReader(new FileReader("lecturas.txt"))) {
            String leida = lector.readLine();
            while (leida != null) {
                partes = leida.split(";");
                fechas.add(partes[0]);
                valores.add(Integer.parseInt(partes[1].trim()));
                leida = lector.readLine();
            }
        }

        int consumoTotal = 0, posicion = 1;
        while (posicion < valores.size()) {
            int consumo = valores.get(posicion) - valores.get(posicion - 1);
            System.out.println(fechas.get(posicion) + ": " + consumo + " kWh");
            consumoTotal += consumo;
            posicion++;
        }
        System.out.println("Consumo total: " + consumoTotal + " kWh");
    }
}
