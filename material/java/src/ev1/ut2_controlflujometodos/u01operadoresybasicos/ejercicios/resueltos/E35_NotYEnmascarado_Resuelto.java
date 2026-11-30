package ev1.ut2_controlflujometodos.u01operadoresybasicos.ejercicios.resueltos;

/**
 * OBJETIVO: Muestra {@code ~45} y después {@code ~45 & 0xFF}.
 *
 *
 * SOLUCIÓN: {@code ~} invierte los 32 bits y da -46. Con {@code & 0xFF} te quedas
 * solo con el byte de la derecha: 210.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E35_NotYEnmascarado_Resuelto {
    public static void main(String[] args) {
        int numero = 45;

        System.out.println(~numero);
        System.out.println(~numero & 0xFF);
    }
}
