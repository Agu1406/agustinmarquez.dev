package ev1.ut2_controlflujometodos.u04metodos.ejercicios.resueltos;

import java.util.Scanner;

/**
 * OBJETIVO: Crea el metodo void dibujarTriangulo, que reciba la altura y dibuje un triangulo de
 * asteriscos: 1 en la primera fila, 2 en la segunda, y asi hasta la altura. En main lee la altura.
 *
 * SOLUCIÓN: Dos for anidados: el externo recorre las filas y el interno imprime tantos asteriscos
 * como indica la fila.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E19_VoidTrianguloAsteriscos_Resuelto {
    public static void dibujarTriangulo(int altura) {
        int fila;
        int columna;
        for (fila = 1; fila <= altura; fila++) {
            for (columna = 1; columna <= fila; columna++) {
                System.out.print("*");
            }
            System.out.println();
        }
    }

    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int altura;
        System.out.print("Altura: ");
        altura = teclado.nextInt();
        dibujarTriangulo(altura);
    }
}
