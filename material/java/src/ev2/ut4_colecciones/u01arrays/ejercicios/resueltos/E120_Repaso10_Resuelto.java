package ev2.ut4_colecciones.u01arrays.ejercicios.resueltos;

/**
 * OBJETIVO: Bloque Repaso: practica 10 de arrays.
 *
 * SOLUCIÓN: Ejemplo del bloque Repaso.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/agustinmarquez.dev">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E120_Repaso10_Resuelto {
    public static void main(String[] args) {
        int[] a;
        int suma;
        a = new int[] { 1, 2, 3 }, b = { 4, 5, 6 };
        suma = 0;
        for (int valor : a) suma += valor;
        for (int valor : b) suma += valor;
        System.out.println("repaso suma=" + suma);
    }
}
