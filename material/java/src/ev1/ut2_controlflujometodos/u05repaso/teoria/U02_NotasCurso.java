package ev1.ut2_controlflujometodos.u05repaso.teoria;

import java.util.Scanner;

/**
 * Repaso UT2: media de notas leidas una a una sin usar arrays.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 13/12/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/agustinmarquez.dev">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class U02_NotasCurso {

    public static double calcularMedia(double suma, int cantidad) {
        double media;

        media = suma / cantidad;
        return media;
    }

    public static String calificar(double media) {
        String mensaje;

        if (media >= 5) {
            mensaje = "Aprobado";
        } else {
            mensaje = "Suspenso";
        }
        return mensaje;
    }

    public static void main(String[] args) {
        Scanner teclado;
        int cantidadNotas;
        int contador;
        double nota;
        double suma;
        double media;
        String resultado;

        teclado = new Scanner(System.in);
        System.out.print("Cuantas notas vas a introducir? ");
        cantidadNotas = teclado.nextInt();
        suma = 0;
        contador = 1;
        while (contador <= cantidadNotas) {
            System.out.print("Nota " + contador + ": ");
            nota = teclado.nextDouble();
            suma = suma + nota;
            contador++;
        }
        media = calcularMedia(suma, cantidadNotas);
        resultado = calificar(media);
        System.out.printf("Media %.2f -> %s%n", media, resultado);
    }
}
