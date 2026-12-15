package ev2.ut4_colecciones.u01arrays.ejercicios.resueltos;

/**
 * OBJETIVO: Bloque Extremos: practica 10 de arrays.
 *
 * SOLUCIÓN: Ejemplo del bloque Extremos.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/agustinmarquez.dev">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E70_Extremos10_Resuelto {
    public static void main(String[] args) {
        int[] datos;
        int maximo;
        datos = new int[] { 3, 9, 1, 7 };
        maximo = datos[0], minimo = datos[0];
        for (int valor : datos) {
            if (valor > maximo) maximo = valor;
            if (valor < minimo) minimo = valor;
        }
        System.out.println("max=" + maximo + " min=" + minimo);
    }
}
