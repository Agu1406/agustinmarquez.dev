package ev1.ut2_controlflujometodos.u04metodos.ejercicios.resueltos;

import java.util.Scanner;

/**
 * OBJETIVO: Crea el metodo double calcularImc (peso entre altura al cuadrado) y el metodo void
 * mostrarCategoria, que reciba el imc e imprima Bajo peso (menos de 18.5), Normal (menos de 25) o
 * Sobrepeso. En main lee peso y altura.
 *
 * SOLUCIÓN: El calculo se puede reutilizar en otros programas; la presentacion del texto queda
 * aparte. Cada metodo tiene una responsabilidad.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E62_SepararCalculoYMuestra_Resuelto {
    public static double calcularImc(double peso, double altura) {
        return peso / (altura * altura);
    }

    public static void mostrarCategoria(double imc) {
        if (imc < 18.5) {
            System.out.println("Bajo peso");
        } else if (imc < 25) {
            System.out.println("Normal");
        } else {
            System.out.println("Sobrepeso");
        }
    }

    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        double peso;
        double altura;
        double imc;
        System.out.print("Peso (kg): ");
        peso = teclado.nextDouble();
        System.out.print("Altura (m): ");
        altura = teclado.nextDouble();
        imc = calcularImc(peso, altura);
        System.out.println("IMC: " + imc);
        mostrarCategoria(imc);
    }
}
