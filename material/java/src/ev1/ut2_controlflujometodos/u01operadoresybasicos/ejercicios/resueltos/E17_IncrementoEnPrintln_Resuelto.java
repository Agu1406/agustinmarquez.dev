package ev1.ut2_controlflujometodos.u01operadoresybasicos.ejercicios.resueltos;

/**
 * <p><b>OBJETIVO:</b> Con {@code n = 5}, muestra en tres {@code println} seguidos
 * {@code n++}, {@code n} y {@code ++n}.</p>
 *
 * <br>
 *
 * <p><b>SOLUCIÓN:</b> {@code n++} muestra 5 y deja {@code n} en 6; el segundo {@code println} muestra 6
 * y {@code ++n} sube a 7 antes de mostrarlo. Salen 5, 6 y 7.</p>
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://www.agustinmarquez.dev">Sitio web</a>
 */
public class E17_IncrementoEnPrintln_Resuelto {
    public static void main(String[] args) {
        int n = 5;

        System.out.println(n++);
        System.out.println(n);
        System.out.println(++n);
    }
}
