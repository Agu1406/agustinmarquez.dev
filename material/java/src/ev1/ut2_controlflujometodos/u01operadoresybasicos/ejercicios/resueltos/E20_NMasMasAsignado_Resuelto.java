package ev1.ut2_controlflujometodos.u01operadoresybasicos.ejercicios.resueltos;

/**
 * <p><b>OBJETIVO:</b> Con {@code n = 10}, ejecuta {@code n = n++} y muestra {@code n}.
 * Después reinicia {@code n} a 10, ejecuta {@code n = ++n} y vuelve a mostrarlo.</p>
 *
 * <br>
 *
 * <p><b>SOLUCIÓN:</b> {@code n = n++} guarda el valor de antes del incremento y anula la subida:
 * {@code n} sigue valiendo 10. {@code n = ++n} sí deja 11.</p>
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://www.agustinmarquez.dev">Sitio web</a>
 */
public class E20_NMasMasAsignado_Resuelto {
    public static void main(String[] args) {
        int n = 10;

        n = n++;
        System.out.println(n);
        n = 10;
        n = ++n;
        System.out.println(n);
    }
}
