package ev2.ut4_colecciones.u03avanzadodatos.ejercicios.resueltos;

import java.util.Scanner;

/**
 * OBJETIVO:Pide una lista de productos separados por comas o puntos y coma (con espacios
 * opcionales) y usa split con una expresion regular para mostrar cada producto en una linea.
 *
 * SOLUCIÓN:El patron \s*[,;]\s* separa por coma o punto y coma absorbiendo los espacios de
 * alrededor. split devuelve un array con los productos ya limpios.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E19_RegexSplitSeparadores_Resuelto {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        String lista;
        String[] productos;
        int posicion;

        System.out.print("Productos separados por , o ;: ");
        lista = teclado.nextLine();
        productos = lista.trim().split("\\s*[,;]\\s*");

        for (posicion = 0; posicion < productos.length; posicion++) {
            System.out.println((posicion + 1) + ". " + productos[posicion]);
        }
    }
}
