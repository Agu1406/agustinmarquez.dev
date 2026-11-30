package ev1.ut2_controlflujometodos.u04metodos.ejercicios.resueltos;

import java.util.Scanner;

/**
 * OBJETIVO: Crea el metodo void mostrarResta, que reciba minuendo y sustraendo e imprima la resta.
 * En main lee dos enteros y llama al metodo dos veces, cambiando el orden de los argumentos.
 *
 * SOLUCIÓN: La resta no es conmutativa: el primer argumento llega al primer parametro y el segundo
 * al segundo, asi que el orden cambia el resultado.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E38_OrdenCambiaResultado_Resuelto {
    public static void mostrarResta(int minuendo, int sustraendo) {
        System.out.println(minuendo + " - " + sustraendo + " = " + (minuendo - sustraendo));
    }

    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int primero;
        int segundo;
        System.out.print("Primer numero: ");
        primero = teclado.nextInt();
        System.out.print("Segundo numero: ");
        segundo = teclado.nextInt();
        mostrarResta(primero, segundo);
        mostrarResta(segundo, primero);
    }
}
