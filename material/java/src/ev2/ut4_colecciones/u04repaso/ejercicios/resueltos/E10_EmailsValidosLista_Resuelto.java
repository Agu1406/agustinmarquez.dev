package ev2.ut4_colecciones.u04repaso.ejercicios.resueltos;

import java.util.ArrayList;
import java.util.Scanner;
import java.util.regex.Pattern;

/**
 * OBJETIVO:Lee tres emails por teclado. Con una expresion regular guarda en un ArrayList los
 * que tengan formato valido y cuenta los descartados. Muestra la lista final y el numero de
 * descartados.
 *
 * SOLUCIÓN:El patron [\w.]+@\w+(\.\w+)+ se compila una vez. Cada email se comprueba con
 * matcher(...).matches(): si cumple va a la lista y si no se suma a descartados.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/agustinmarquez.dev">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E10_EmailsValidosLista_Resuelto {
    public static void main(String[] args) {
        Scanner teclado;
        Pattern patron;
        ArrayList<String> validos;
        teclado = new Scanner(System.in);
        patron = Pattern.compile("[\\w.]+@\\w+(\\.\\w+)+");
        validos = new ArrayList<>();
        String email;
        int descartados = 0, contador;

        for (contador = 1; contador <= 3; contador++) {
            System.out.print("Email " + contador + ": ");
            email = teclado.nextLine();
            if (patron.matcher(email).matches()) {
                validos.add(email);
            } else {
                descartados++;
            }
        }

        System.out.println("Validos: " + validos);
        System.out.println("Descartados: " + descartados);
    }
}
