package ev1.ut2_controlflujometodos.u01operadoresybasicos.ejercicios.resueltos;

/**
 * <p><b>OBJETIVO:</b> Define las constantes de permiso leer (1), escribir (2) y ejecutar (4).
 * Parte de leer y escribir, añade ejecutar, quita escribir y muestra
 * el valor final y si todavía se puede escribir.</p>
 *
 * <br>
 *
 * <p><b>SOLUCIÓN:</b> {@code |} enciende y {@code & ~} apaga. Se pasa de 3 a 7 y de 7 a 5.
 * Para comprobar se usa {@code (permisos & PERMISO_ESCRIBIR) != 0}: sale false.</p>
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://www.agustinmarquez.dev">Sitio web</a>
 */
public class E38_PermisosRwx_Resuelto {
    private static final int PERMISO_LEER = 1 << 0;
    private static final int PERMISO_ESCRIBIR = 1 << 1;
    private static final int PERMISO_EJECUTAR = 1 << 2;

    public static void main(String[] args) {
        int permisos;

        permisos = PERMISO_LEER | PERMISO_ESCRIBIR;
        permisos |= PERMISO_EJECUTAR;
        permisos &= ~PERMISO_ESCRIBIR;
        System.out.println(permisos);
        System.out.println((permisos & PERMISO_ESCRIBIR) != 0);
    }
}
