package ev1.ut2_controlflujometodos.u01operadoresybasicos.ejercicios.resueltos;

/**
 * OBJETIVO: Muestra {@code 7 / 2}, {@code (double) (7 / 2)}, {@code (double) 7 / 2}
 * y {@code 7 / 2.0}.
 *
 *
 * SOLUCIÓN: El casteo pegado al operando se aplica antes de dividir.
 * Salen 3, 3.0, 3.5 y 3.5.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E30_CasteoEnExpresion_Resuelto {
    public static void main(String[] args) {
        System.out.println(7 / 2);
        System.out.println((double) (7 / 2));
        System.out.println((double) 7 / 2);
        System.out.println(7 / 2.0);
    }
}
