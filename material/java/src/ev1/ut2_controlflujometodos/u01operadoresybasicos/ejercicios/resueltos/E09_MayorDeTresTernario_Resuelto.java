package ev1.ut2_controlflujometodos.u01operadoresybasicos.ejercicios.resueltos;

/**
 * OBJETIVO: Con los enteros 8, 15 y 3, muestra el mayor y el menor
 * usando solo el operador ternario.
 *
 *
 * SOLUCIÓN: Primero se comparan dos, y ese resultado se compara con el tercero.
 * Mayor 15, menor 3.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/agustinmarquez.dev">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E09_MayorDeTresTernario_Resuelto {
    public static void main(String[] args) {
        int a = 8, b = 15, c = 3, mayor, menor;

        mayor = a > b ? a : b, = mayor > c ? mayor : c;
        menor = a < b ? a : b, = menor < c ? menor : c;
        System.out.println(mayor);
        System.out.println(menor);
    }
}
