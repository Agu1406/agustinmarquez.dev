package ev1.ut2_controlflujometodos.u04metodos.ejercicios.resueltos;

import java.util.Scanner;

/**
 * OBJETIVO: Crea el metodo double potencia(double base, int exponente) con un for y una version
 * potencia(double base) que devuelva el cuadrado llamando a la primera. En main lee la base.
 *
 * SOLUCIÓN: Una version sobrecargada puede apoyarse en otra para no duplicar codigo:
 * potencia(base) llama a potencia(base, 2).
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E58_SobrecargaLlamadaEntreVersiones_Resuelto {
    public static double potencia(double base, int exponente) {
        double resultado;
        int contador;
        resultado = 1;
        for (contador = 0; contador < exponente; contador++) {
            resultado = resultado * base;
        }
        return resultado;
    }

    public static double potencia(double base) {
        return potencia(base, 2);
    }

    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        double base;
        System.out.print("Base: ");
        base = teclado.nextDouble();
        System.out.println("Cuadrado: " + potencia(base));
        System.out.println("Cubo: " + potencia(base, 3));
    }
}
