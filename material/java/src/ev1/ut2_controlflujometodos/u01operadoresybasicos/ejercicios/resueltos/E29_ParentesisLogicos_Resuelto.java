package ev1.ut2_controlflujometodos.u01operadoresybasicos.ejercicios.resueltos;

/**
 * <p><b>OBJETIVO:</b> Con {@code p = true}, {@code q = false} y {@code r = false}, muestra
 * {@code p || q && r}, {@code (p || q) && r} y {@code !p || q}.</p>
 *
 * <br>
 *
 * <p><b>SOLUCIÓN:</b> {@code &&} se agrupa antes que {@code ||}, así que {@code p || q && r} es
 * {@code p || (q && r)}. Salen true, false y false.</p>
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://www.agustinmarquez.dev">Sitio web</a>
 */
public class E29_ParentesisLogicos_Resuelto {
    public static void main(String[] args) {
        boolean p = true;
        boolean q = false;
        boolean r = false;

        System.out.println(p || q && r);
        System.out.println((p || q) && r);
        System.out.println(!p || q);
    }
}
