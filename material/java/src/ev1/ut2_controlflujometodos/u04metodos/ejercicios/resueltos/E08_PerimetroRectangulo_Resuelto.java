package ev1.ut2_controlflujometodos.u04metodos.ejercicios.resueltos;

import java.util.Scanner;

/**
 * OBJETIVO: Crea el metodo double calcularPerimetro, que reciba base y altura y devuelva el
 * perimetro de un rectangulo. En main lee los dos datos e imprime el resultado.
 *
 * SOLUCIÓN: El perimetro es 2 * (base + altura). El nombre del metodo describe lo que calcula, en
 * camelCase.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E08_PerimetroRectangulo_Resuelto {
    public static double calcularPerimetro(double base, double altura) {
        return 2 * (base + altura);
    }

    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        double base;
        double altura;
        double perimetro;
        System.out.print("Base: ");
        base = teclado.nextDouble();
        System.out.print("Altura: ");
        altura = teclado.nextDouble();
        perimetro = calcularPerimetro(base, altura);
        System.out.println("Perimetro: " + perimetro);
    }
}
