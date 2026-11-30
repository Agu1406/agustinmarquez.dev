package ev1.ut2_controlflujometodos.u04metodos.ejercicios.resueltos;

import java.util.Scanner;

/**
 * OBJETIVO: Crea el metodo String clasificarTriangulo, que reciba tres lados enteros y devuelva
 * equilatero, isosceles o escaleno. En main lee los tres lados.
 *
 * SOLUCIÓN: Si los tres lados son iguales es equilatero; si solo dos lo son, isosceles; si
 * ninguno, escaleno. Cada rama hace return.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E47_ConIfTriangulo_Resuelto {
    public static String clasificarTriangulo(int ladoUno, int ladoDos, int ladoTres) {
        if (ladoUno == ladoDos && ladoDos == ladoTres) {
            return "equilatero";
        }
        if (ladoUno == ladoDos || ladoUno == ladoTres || ladoDos == ladoTres) {
            return "isosceles";
        }
        return "escaleno";
    }

    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int ladoUno;
        int ladoDos;
        int ladoTres;
        System.out.print("Lado 1: ");
        ladoUno = teclado.nextInt();
        System.out.print("Lado 2: ");
        ladoDos = teclado.nextInt();
        System.out.print("Lado 3: ");
        ladoTres = teclado.nextInt();
        System.out.println("Triangulo " + clasificarTriangulo(ladoUno, ladoDos, ladoTres));
    }
}
