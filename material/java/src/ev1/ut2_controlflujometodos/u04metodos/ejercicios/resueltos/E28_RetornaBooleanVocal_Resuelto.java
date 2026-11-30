package ev1.ut2_controlflujometodos.u04metodos.ejercicios.resueltos;

import java.util.Scanner;

/**
 * OBJETIVO: Crea el metodo boolean esVocal, que reciba un char en minuscula y devuelva true si es
 * a, e, i, o o u. En main lee una letra e imprime el resultado.
 *
 * SOLUCIÓN: Se comparan las cinco vocales con || y el resultado de la condicion se devuelve
 * directamente.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E28_RetornaBooleanVocal_Resuelto {
    public static boolean esVocal(char letra) {
        return letra == 'a' || letra == 'e' || letra == 'i' || letra == 'o' || letra == 'u';
    }

    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        char letra;
        System.out.print("Letra en minuscula: ");
        letra = teclado.next().charAt(0);
        System.out.println("Es vocal? " + esVocal(letra));
    }
}
