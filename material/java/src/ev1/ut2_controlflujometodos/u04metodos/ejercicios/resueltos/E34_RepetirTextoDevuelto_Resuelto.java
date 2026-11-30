package ev1.ut2_controlflujometodos.u04metodos.ejercicios.resueltos;

import java.util.Scanner;

/**
 * OBJETIVO: Crea el metodo String repetir, que reciba un String texto y un int veces y devuelva el
 * texto concatenado tantas veces. En main lee ambos datos e imprime el resultado.
 *
 * SOLUCIÓN: Un acumulador String empieza vacio y un for le concatena el texto en cada vuelta. Se
 * devuelve al terminar.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E34_RepetirTextoDevuelto_Resuelto {
    public static String repetir(String texto, int veces) {
        String resultado;
        int contador;
        resultado = "";
        for (contador = 0; contador < veces; contador++) {
            resultado = resultado + texto;
        }
        return resultado;
    }

    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        String texto;
        int veces;
        System.out.print("Texto: ");
        texto = teclado.nextLine();
        System.out.print("Veces: ");
        veces = teclado.nextInt();
        System.out.println(repetir(texto, veces));
    }
}
