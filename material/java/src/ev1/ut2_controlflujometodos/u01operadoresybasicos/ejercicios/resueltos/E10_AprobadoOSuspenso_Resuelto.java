package ev1.ut2_controlflujometodos.u01operadoresybasicos.ejercicios.resueltos;

import java.util.Scanner;

/**
 * <p><b>OBJETIVO:</b> Lee una nota entera por teclado y muestra «Aprobado» si es 5 o más
 * y «Suspenso» si no, usando el operador ternario.</p>
 *
 * <br>
 *
 * <p><b>SOLUCIÓN:</b> {@code nota >= 5 ? "Aprobado" : "Suspenso"} elige entre dos textos
 * sin necesidad de un {@code if}. Con 7 sale Aprobado y con 3 sale Suspenso.</p>
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://www.agustinmarquez.dev">Sitio web</a>
 */
public class E10_AprobadoOSuspenso_Resuelto {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int nota;
        String resultado;

        System.out.print("Nota: ");
        nota = teclado.nextInt();
        resultado = nota >= 5 ? "Aprobado" : "Suspenso";
        System.out.println(resultado);
    }
}
