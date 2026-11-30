package ev3.EX3.E01_ExamenRA3ev.E01_TarifasAparcamiento;
import java.util.ArrayList;
import java.util.List;
import java.util.Locale;
import java.util.Scanner;
/**
 * Tarifas — resuelto.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class Done {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        teclado.useLocale(Locale.US);
        int cantidad = teclado.nextInt();
        List<Cobrable> lista = new ArrayList<>();
        int indice = 0;
        String tipo;
        int minutos;
        double total = 0;
        Cobrable masCaro = null;

        while (indice < cantidad) {
            tipo = teclado.next();
            minutos = teclado.nextInt();
            if (tipo.equals("coche")) {
                lista.add(new Coche(minutos));
            } else if (tipo.equals("moto")) {
                lista.add(new Moto(minutos));
            } else if (tipo.equals("furgoneta")) {
                lista.add(new Furgoneta(minutos));
            } else {
                System.out.println("Tipo desconocido: " + tipo);
            }
            indice++;
        }

        if (lista.isEmpty()) {
            System.out.println("Sin vehículos");
            return;
        }

        for (Cobrable vehiculo : lista) {
            System.out.println(vehiculo.ticket());
            total += vehiculo.importe();
            if (masCaro == null || vehiculo.importe() > masCaro.importe()) {
                masCaro = vehiculo;
            }
        }
        System.out.printf(Locale.US, "Total: %.2f €%n", total);
        System.out.println("Más caro: " + masCaro.ticket());
    }
}
