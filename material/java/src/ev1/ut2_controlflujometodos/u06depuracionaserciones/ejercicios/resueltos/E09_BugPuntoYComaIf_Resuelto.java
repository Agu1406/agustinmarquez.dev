package ev1.ut2_controlflujometodos.u06depuracionaserciones.ejercicios.resueltos;

/**
 * OBJETIVO: Este programa imprime "Aprobado" aunque la nota es 3. Encuentra el error de
 * sintaxis que cambia el significado del if y corrígelo. Debe imprimir "Suspenso" cuando
 * la nota es menor que 5.
 *
 * SOLUCIÓN: El punto y coma tras {@code if (nota >= 5)} era una sentencia vacía: el if no
 * controlaba nada y el bloque siguiente se ejecutaba siempre. Quitando el punto y coma,
 * "Aprobado" solo sale con nota 5 o más y con nota 3 se imprime "Suspenso".
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E09_BugPuntoYComaIf_Resuelto {
    public static void main(String[] args) {
        int nota = 3;

        if (nota >= 5) {
            System.out.println("Aprobado");
        }
        if (nota < 5) {
            System.out.println("Suspenso");
        }
    }
}
