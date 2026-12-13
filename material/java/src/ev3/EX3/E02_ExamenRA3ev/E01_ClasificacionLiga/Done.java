package ev3.EX3.E02_ExamenRA3ev.E01_ClasificacionLiga;
import java.util.Arrays;
import java.util.Scanner;
/**
 * Liga — resuelto.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/agustinmarquez.dev">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class Done {
    public static void main(String[] args) {
        Scanner teclado;
        int cantidad;
        teclado = new Scanner(System.in);
        cantidad = teclado.nextInt();
        if (cantidad == 0) {
            System.out.println("Sin equipos");
            return;
        }
        Equipo[] equipos = new Equipo[cantidad];
        int indice = 0;
        while (indice < cantidad) {
            equipos[indice] = new Equipo(teclado.next(), teclado.nextInt(), teclado.nextInt(), teclado.nextInt(), teclado.nextInt(), teclado.nextInt());
            indice++;
        }
        Arrays.sort(equipos);
        indice = 0;
        while (indice < cantidad) {
            int dif = equipos[indice].diferencia();
            String signo = dif > 0 ? "+" + dif : String.valueOf(dif);
            System.out.println((indice + 1) + ". " + equipos[indice].getNombre() + " " + equipos[indice].puntos() + " pts (" + equipos[indice].jugados() + " PJ, " + signo + ")");
            indice++;
        }
    }
}
