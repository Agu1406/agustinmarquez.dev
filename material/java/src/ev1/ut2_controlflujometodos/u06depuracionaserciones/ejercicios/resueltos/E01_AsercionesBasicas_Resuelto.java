package ev1.ut2_controlflujometodos.u06depuracionaserciones.ejercicios.resueltos;

/**
 * OBJETIVO: La variable n vale 5. Añade una aserción con mensaje que compruebe que n es
 * positivo e imprime "n = " seguido de su valor. Ejecuta con -ea y cambia n a -1 para ver
 * el AssertionError.
 *
 * SOLUCIÓN: {@code assert n > 0 : "n debe ser positivo";} se cumple con n = 5 y el programa
 * imprime el valor. Con -ea y n negativo el programa se detiene con ese mensaje. Sin -ea
 * la aserción se ignora y se imprime igualmente.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 03/06/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E01_AsercionesBasicas_Resuelto {
    public static void main(String[] args) {
        int n = 5;

        assert n > 0 : "n debe ser positivo";
        System.out.println("n = " + n);
    }
}
