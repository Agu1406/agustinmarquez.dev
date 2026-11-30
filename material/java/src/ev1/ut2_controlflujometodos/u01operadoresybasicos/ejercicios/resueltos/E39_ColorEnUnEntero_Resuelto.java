package ev1.ut2_controlflujometodos.u01operadoresybasicos.ejercicios.resueltos;

/**
 * <p><b>OBJETIVO:</b> Empaqueta rojo = 200, verde = 100 y azul = 50 en un solo entero con
 * {@code (rojo << 16) | (verde << 8) | azul} y extrae después el verde
 * con {@code (color >> 8) & 0xFF}.</p>
 *
 * <br>
 *
 * <p><b>SOLUCIÓN:</b> Cada componente ocupa 8 bits. El color vale 13132850 y el verde extraído es 100.</p>
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://www.agustinmarquez.dev">Sitio web</a>
 */
public class E39_ColorEnUnEntero_Resuelto {
    public static void main(String[] args) {
        int rojo = 200;
        int verde = 100;
        int azul = 50;
        int color;
        int verdeExtraido;

        color = (rojo << 16) | (verde << 8) | azul;
        verdeExtraido = (color >> 8) & 0xFF;
        System.out.println(color);
        System.out.println(verdeExtraido);
    }
}
