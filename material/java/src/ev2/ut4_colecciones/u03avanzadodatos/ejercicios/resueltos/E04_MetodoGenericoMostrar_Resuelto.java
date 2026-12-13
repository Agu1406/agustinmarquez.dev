package ev2.ut4_colecciones.u03avanzadodatos.ejercicios.resueltos;

import java.util.ArrayList;
import java.util.List;
import java.util.Scanner;

/**
 * OBJETIVO:Escribe un metodo generico static <T> void mostrarLista(List<T> lista) que imprima
 * cada elemento con su posicion. Usalo con una lista de Integer y otra de String leidas por
 * teclado (dos datos de cada tipo).
 *
 * SOLUCIÓN:El tipo <T> se declara antes del tipo de retorno. El mismo metodo sirve para
 * cualquier lista porque solo usa get y size, sin depender del tipo concreto.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/agustinmarquez.dev">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E04_MetodoGenericoMostrar_Resuelto {
    static <T> void mostrarLista(List<T> lista) {
        int posicion;

        for (posicion = 0; posicion < lista.size(); posicion++) {
            System.out.println(posicion + ": " + lista.get(posicion));
        }
    }

    public static void main(String[] args) {
        Scanner teclado;
        List<Integer> numeros;
        List<String> nombres;
        teclado = new Scanner(System.in);
        numeros = new ArrayList<>();
        nombres = new ArrayList<>();
        int contador;

        for (contador = 1; contador <= 2; contador++) {
            System.out.print("Numero " + contador + ": ");
            numeros.add(Integer.parseInt(teclado.nextLine()));
        }
        for (contador = 1; contador <= 2; contador++) {
            System.out.print("Nombre " + contador + ": ");
            nombres.add(teclado.nextLine());
        }

        System.out.println("Numeros:");
        mostrarLista(numeros);
        System.out.println("Nombres:");
        mostrarLista(nombres);
    }
}
