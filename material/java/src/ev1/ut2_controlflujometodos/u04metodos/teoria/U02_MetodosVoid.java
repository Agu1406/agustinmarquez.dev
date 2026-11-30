package ev1.ut2_controlflujometodos.u04metodos.teoria;

import java.util.Scanner;

/**
 * Teoria: metodos {@code void} en Java.
 *
 * Objetivo: crear metodos que ejecutan una accion pero no devuelven ningun valor.
 *
 * Un metodo void se usa cuando solo quieres hacer algo: imprimir un mensaje, dibujar un menu en
 * pantalla, mostrar un resultado que ya calculaste antes, etc.
 *
 *   - Sin parametros: {@code mostrarMensaje()} no necesita datos externos.
 *   - Con parametros: {@code saludar(String nombre)} recibe el nombre para personalizar el saludo.
 *   - Sin return: el metodo termina al llegar a la ultima linea o con {@code return;} vacio (salida anticipada).
 *
 * Ejercicios en {@code ejercicios/pendientes} y {@code ejercicios/resueltos}: del E11 al E20.
 * Bloque anterior: {@link U01_Metodos}. Siguiente: {@link U03_MetodosReturn}.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 03/06/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class U02_MetodosVoid {

    public static void mostrarMensaje() {
        System.out.println("Hola desde un metodo void");
    }

    public static void saludar(String nombre) {
        System.out.println("Hola, " + nombre);
    }

    public static void mostrarSeparador() {
        System.out.println("--------------------");
    }

    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        String nombre;
        mostrarSeparador();
        mostrarMensaje();
        System.out.print("Nombre: ");
        nombre = teclado.nextLine();
        saludar(nombre);
        mostrarSeparador();
    }
}
