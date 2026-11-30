package ev1.ut2_controlflujometodos.u04metodos.ejercicios.resueltos;

import java.util.Scanner;

/**
 * OBJETIVO: Crea el metodo void dibujarLinea, que reciba un int longitud y un char simbolo e
 * imprima el simbolo repetido longitud veces en una sola linea. En main lee ambos datos.
 *
 * SOLUCIÓN: Un for imprime el simbolo con print y al final un println cierra la linea. char se lee
 * con next().charAt(0).
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E15_VoidDibujarLinea_Resuelto {
    public static void dibujarLinea(int longitud, char simbolo) {
        int posicion;
        for (posicion = 0; posicion < longitud; posicion++) {
            System.out.print(simbolo);
        }
        System.out.println();
    }

    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int longitud;
        char simbolo;
        System.out.print("Longitud: ");
        longitud = teclado.nextInt();
        System.out.print("Simbolo: ");
        simbolo = teclado.next().charAt(0);
        dibujarLinea(longitud, simbolo);
    }
}
