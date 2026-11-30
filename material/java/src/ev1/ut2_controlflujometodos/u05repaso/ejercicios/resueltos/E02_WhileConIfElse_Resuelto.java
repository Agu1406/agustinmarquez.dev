package ev1.ut2_controlflujometodos.u05repaso.ejercicios.resueltos;

/**
 * OBJETIVO: Con un while cuenta del 1 al 20 y muestra si cada numero es PAR o IMPAR con if-else.
 *
 * SOLUCIÓN: Un while avanza el contador hasta 20; un if-else con numero % 2 == 0 elige la etiqueta y el contador sube al final de cada vuelta.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 29/05/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E02_WhileConIfElse_Resuelto {

    public static void main(String[] args) {
        int numero;

        numero = 1;
        while (numero <= 20) {
            if (numero % 2 == 0) {
                System.out.println(numero + " PAR");
            } else {
                System.out.println(numero + " IMPAR");
            }
            numero++;
        }
    }
}
