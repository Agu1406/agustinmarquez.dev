package ev2.EX2.E16_ExamenRA246.E04_SimulacionCorta;

import java.util.Random;
import java.util.Scanner;

/**
 * Enunciado: enunciado.md.
 *
 * OBJETIVO: n tiradas + una Serie; mostrar suma y series creadas.
 *
 * SOLUCION: validar n; new Serie; Random(1); bucle rollDie.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 07/12/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class Done {

    public static int rollDie(Random random) {
        return 1 + random.nextInt(6);
    }

    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        Random random;
        int cantidad;
        int posicion;
        int total;

        cantidad = teclado.nextInt();
        if (cantidad < 1 || cantidad > 10) {
            System.out.println("Datos no validos");
            return;
        }

        new Serie();
        random = new Random(1);
        total = 0;
        for (posicion = 0; posicion < cantidad; posicion++) {
            total = total + rollDie(random);
        }

        System.out.println("Suma: " + total);
        System.out.println("Series creadas: " + Serie.getCreadas());
    }
}

class Serie {
    private static int creadas;

    Serie() {
        creadas++;
    }

    static int getCreadas() {
        return creadas;
    }
}
