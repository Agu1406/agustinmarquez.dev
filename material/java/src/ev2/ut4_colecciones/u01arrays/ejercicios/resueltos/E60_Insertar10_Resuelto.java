package ev2.ut4_colecciones.u01arrays.ejercicios.resueltos;

/**
 * OBJETIVO: Bloque Insertar: practica 10 de arrays.
 *
 * SOLUCIÓN: Ejemplo del bloque Insertar.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/agustinmarquez.dev">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E60_Insertar10_Resuelto {
    public static void main(String[] args) {
        int[] baseArr;
        int pos;
        baseArr = { 1, 2, 4, 5 }, resultado = new int[baseArr.length + 1];
        pos = 1, valorNuevo = 99;
        for (int indice = 0, destino = 0; indice < baseArr.length; indice++) {
            if (destino == pos) {
                resultado[destino++] = valorNuevo;
            }
            resultado[destino++] = baseArr[indice];
        }
        if (pos == baseArr.length) {
            resultado[pos] = valorNuevo;
        }
        System.out.println(java.util.Arrays.toString(resultado));
    }
}
