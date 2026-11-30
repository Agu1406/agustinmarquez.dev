package ev1.ut2_controlflujometodos.u01operadoresybasicos.ejercicios.resueltos;

/**
 * OBJETIVO: Calcula cuántas cifras tiene el número 98765 con
 * {@code (int) Math.log10(n) + 1}.
 *
 *
 * SOLUCIÓN: {@code Math.log10(98765)} vale algo más de 4.9; el casteo a {@code int} lo deja
 * en 4 y sumar 1 da 5 cifras.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E47_CifrasConLog10_Resuelto {
    public static void main(String[] args) {
        int numero = 98765;
        int cifras;

        cifras = (int) Math.log10(numero) + 1;
        System.out.println(numero + " tiene " + cifras + " cifras");
    }
}
