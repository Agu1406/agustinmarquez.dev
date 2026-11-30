package ev1.ut1_fundamentosjava.u01entornojvmjdk.ejercicios.resueltos;

/**
 * <p><b>OBJETIVO:</b> Dibuja un triángulo de asteriscos de cuatro filas usando solo {@code System.out.println}. Cada fila es un {@code println} distinto; ajusta los espacios del principio para centrar la figura.</p>
 *
 * <br>
 *
 * <p><b>SOLUCIÓN:</b> Cada fila tiene un espacio menos al principio y dos asteriscos más que la anterior. Los espacios dentro de las comillas también se imprimen.</p>
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://www.agustinmarquez.dev">Sitio web</a>
 */
public class E06_FiguraConPrintln_Resuelto {
    public static void main(String[] args) {
        System.out.println("   *");
        System.out.println("  ***");
        System.out.println(" *****");
        System.out.println("*******");
    }
}
