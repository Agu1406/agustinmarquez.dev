package ev1.ut2_controlflujometodos.u05repaso.ejercicios.resueltos;

/**
 * OBJETIVO: Con un for recorre del 1 al 15 y muestra si cada numero es mayor que 8 o menor o igual que 8 con if-else.
 *
 * SOLUCIÓN: Un for recorre del 1 al 15; un if-else compara numero > 8 y muestra una de las dos frases.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 29/05/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E05_ForConIfElse_Resuelto {

    public static void main(String[] args) {
        int numero;

        for (numero = 1; numero <= 15; numero++) {
            if (numero > 8) {
                System.out.println(numero + " mayor que 8");
            } else {
                System.out.println(numero + " menor o igual que 8");
            }
        }
    }
}
