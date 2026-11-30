package ev1.ut2_controlflujometodos.u06depuracionaserciones.ejercicios.pendientes;

/**
 * OBJETIVO: La media de 7 y 8 debería ser 7.5, pero el programa imprime 7.0. Encuentra el
 * bug lógico (división entera) y corrígelo. Después añade una aserción que compruebe que
 * la media está entre el valor mínimo y el máximo de las dos notas.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E10_BugDivisionEntera_Pendiente {
    public static void main(String[] args) {
        int notaUno = 7;
        int notaDos = 8;
        double media;

        media = (notaUno + notaDos) / 2;
        // TODO: assert de la media
        System.out.println("Media = " + media);
    }
}
