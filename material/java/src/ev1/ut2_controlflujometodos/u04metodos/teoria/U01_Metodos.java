package ev1.ut2_controlflujometodos.u04metodos.teoria;

import java.util.Scanner;

/**
 * Teoria: introduccion a los metodos en Java.
 *
 * Objetivo: entender que es un metodo, por que sirve y como se declara y se llama.
 *
 * Un metodo es un bloque de codigo con nombre que realiza una tarea concreta.
 * Modularizar (dividir el programa en metodos) hace el codigo mas legible, reutilizable y facil
 * de depurar.
 *
 * Partes de un metodo:
 *
 *   - modificador: en este curso usamos {@code public static} para llamar desde {@code main}.
 *   - tipo de retorno: {@code void} si no devuelve nada, o {@code int}, {@code double}, {@code String}, etc.
 *   - nombre: en camelCase y descriptivo ({@code calcularMedia}, {@code mostrarMenu}).
 *   - parametros: datos que recibe entre parentesis (puede no tener ninguno).
 *   - cuerpo: instrucciones entre llaves.
 *
 * Llamada a un metodo: se escribe el nombre seguido de parentesis. Si devuelve un valor, puedes
 * guardarlo en una variable o usarlo directamente dentro de un {@code println}.
 *
 * Siguientes bloques: {@link U02_MetodosVoid}, {@link U03_MetodosReturn},
 * {@link U04_MetodosParametros}, {@link U05_MetodosEstructuras},
 * {@link U06_MetodosSobrecarga}, {@link U07_MetodosComparacion} y {@link U08_Repaso}.
 *
 * Ejercicios en {@code ejercicios/pendientes} y {@code ejercicios/resueltos}: del E01 al E10.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 29/05/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class U01_Metodos {

    public static void mostrarBienvenida() {
        System.out.println("Bienvenido al programa");
    }

    public static int sumar(int primero, int segundo) {
        return primero + segundo;
    }

    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int primero;
        int segundo;
        int resultado;
        mostrarBienvenida();
        System.out.print("Primer numero: ");
        primero = teclado.nextInt();
        System.out.print("Segundo numero: ");
        segundo = teclado.nextInt();
        resultado = sumar(primero, segundo);
        System.out.println("Suma: " + resultado);
        System.out.println("Suma de 10 y 2: " + sumar(10, 2));
    }
}
