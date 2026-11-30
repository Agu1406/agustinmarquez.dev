package ev3.ut6_pooavanzadaestructuras.u04interfaces.ejercicios.resueltos;

import java.util.Arrays;

/**
 * OBJETIVO: Producto implements Comparable por precio; ordena array.
 *
 * SOLUCIÓN: compareTo permite orden natural.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>

 */
public class E07_ComparableIdea_Resuelto {

    static class Producto implements Comparable<Producto> {
        String nombre;
        double precio;
        Producto(String nombre, double precio) {
            this.nombre = nombre;
            this.precio = precio;
        }
        public int compareTo(Producto otro) {
            return Double.compare(this.precio, otro.precio);
        }
        public String toString() { return nombre + ":" + precio; }
    }
    public static void main(String[] args) {
        Producto[] lista = { new Producto("A", 30), new Producto("B", 10) };
        Arrays.sort(lista);
        int indice;
        for (indice = 0; indice < lista.length; indice++) {
            System.out.println(lista[indice]);
        }
    }
}
