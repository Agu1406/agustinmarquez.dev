package ev1.ut2_controlflujometodos.u04metodos.teoria;

import java.util.Scanner;

/**
 * Teoria: comparacion de tipos de metodo y buenas practicas.
 *
 * Objetivo: decidir que tipo de metodo usar segun el problema y como organizar el codigo.
 *
 *   - void sin parametros: accion fija ({@code mostrarMenu}, {@code mostrarCreditos}).
 *   - void con parametros: accion que depende de datos ({@code saludar(nombre)}).
 *   - con return: calculo o consulta que devuelve un valor para usarlo despues.
 *   - con estructuras internas: if, bucles o switch dentro del metodo para la logica.
 *   - sobrecarga: mismo nombre, distintas firmas, misma idea de operacion.
 *
 * Buenas practicas (nivel DAM/DAW inicial):
 *
 *   - Un metodo, una responsabilidad: que haga una cosa clara y con nombre descriptivo.
 *   - {@code main} corto: leer entrada, llamar metodos, mostrar salida.
 *   - Declarar variables al inicio del metodo; nombres en camelCase.
 *   - Reutilizar metodos en lugar de copiar y pegar el mismo codigo.
 *
 * Ejercicios en {@code ejercicios/pendientes} y {@code ejercicios/resueltos}: del E61 al E70.
 * Bloque anterior: {@link U06_MetodosSobrecarga}. Cierre del subtema: {@link U08_Repaso}.
 * Practica de centro: {@code practicas/madridiescalderonbarcametodos/}.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 03/06/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class U07_MetodosComparacion {

    public static int leerEntero(Scanner teclado, String mensaje) {
        System.out.print(mensaje);
        return teclado.nextInt();
    }

    public static boolean esPar(int numero) {
        return numero % 2 == 0;
    }

    public static void mostrarResultado(int numero, boolean par) {
        if (par) {
            System.out.println(numero + " es par");
        } else {
            System.out.println(numero + " es impar");
        }
    }

    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int numero;
        numero = leerEntero(teclado, "Numero: ");
        mostrarResultado(numero, esPar(numero));
    }
}
