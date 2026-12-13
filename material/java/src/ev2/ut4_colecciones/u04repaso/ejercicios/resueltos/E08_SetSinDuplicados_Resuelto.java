package ev2.ut4_colecciones.u04repaso.ejercicios.resueltos;

import java.util.HashSet;
import java.util.Scanner;
import java.util.TreeSet;

/**
 * OBJETIVO:Lee seis enteros por teclado y guardalos en un HashSet<Integer>. Cuenta cuantos
 * estaban repetidos (add devuelve false) y muestra los valores unicos ordenados con un TreeSet.
 *
 * SOLUCIÓN:add devuelve false si el elemento ya estaba, y esa es la senal para contar un
 * repetido. new TreeSet<>(conjunto) copia los valores y los deja ordenados.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/agustinmarquez.dev">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E08_SetSinDuplicados_Resuelto {
    public static void main(String[] args) {
        Scanner teclado;
        HashSet<Integer> conjunto;
        teclado = new Scanner(System.in);
        conjunto = new HashSet<>();
        TreeSet<Integer> ordenados;
        int numero, repetidos = 0, contador;

        for (contador = 1; contador <= 6; contador++) {
            System.out.print("Numero " + contador + ": ");
            numero = Integer.parseInt(teclado.nextLine());
            if (!conjunto.add(numero)) {
                repetidos++;
            }
        }

        ordenados = new TreeSet<>(conjunto);
        System.out.println("Valores unicos ordenados: " + ordenados);
        System.out.println("Repetidos descartados: " + repetidos);
    }
}
