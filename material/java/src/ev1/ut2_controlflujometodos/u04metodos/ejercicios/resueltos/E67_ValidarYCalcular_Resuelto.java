package ev1.ut2_controlflujometodos.u04metodos.ejercicios.resueltos;

import java.util.Scanner;

/**
 * OBJETIVO: Crea el metodo boolean esNotaValida (entre 0 y 10) y el metodo String calificar
 * (Suspenso, Aprobado, Notable o Sobresaliente). En main lee la nota: si no es valida imprime Nota
 * no valida; si lo es, imprime la calificacion.
 *
 * SOLUCIÓN: Un metodo valida y otro calcula. main combina ambos con un if y evita calificar datos
 * incorrectos.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E67_ValidarYCalcular_Resuelto {
    public static boolean esNotaValida(double nota) {
        return nota >= 0 && nota <= 10;
    }

    public static String calificar(double nota) {
        if (nota < 5) {
            return "Suspenso";
        } else if (nota < 7) {
            return "Aprobado";
        } else if (nota < 9) {
            return "Notable";
        }
        return "Sobresaliente";
    }

    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        double nota;
        System.out.print("Nota: ");
        nota = teclado.nextDouble();
        if (esNotaValida(nota)) {
            System.out.println(calificar(nota));
        } else {
            System.out.println("Nota no valida");
        }
    }
}
