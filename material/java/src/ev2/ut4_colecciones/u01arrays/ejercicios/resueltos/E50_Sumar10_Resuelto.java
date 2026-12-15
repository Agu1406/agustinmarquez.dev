package ev2.ut4_colecciones.u01arrays.ejercicios.resueltos;

/**
 * OBJETIVO: Bloque Sumar: practica 10 de arrays.
 *
 * SOLUCIÓN: Ejemplo del bloque Sumar.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/agustinmarquez.dev">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E50_Sumar10_Resuelto {
    public static void main(String[] args) {
        int[] datos;
        int suma;
        datos = new int[] { 10, 12, 14 };
        suma = 0;
        for (int valor : datos) {
            suma += valor;
        }
        System.out.println(suma);
    }
}
