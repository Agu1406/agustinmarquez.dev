package ev1.ut2_controlflujometodos.u01operadoresybasicos.ejercicios.resueltos;

/**
 * <p><b>OBJETIVO:</b> Muestra con tres decimales el seno y el coseno de 60 grados
 * y la tangente de 45 grados. Convierte antes a radianes.</p>
 *
 * <br>
 *
 * <p><b>SOLUCIÓN:</b> {@code Math.toRadians} pasa de grados a radianes, que es lo que esperan
 * {@code sin}, {@code cos} y {@code tan}. Salen 0.866, 0.500 y 1.000.</p>
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://www.agustinmarquez.dev">Sitio web</a>
 */
public class E46_TrigonometriaGrados_Resuelto {
    public static void main(String[] args) {
        double grados = 60.0;
        double radianes;

        radianes = Math.toRadians(grados);
        System.out.printf("sin(60) = %.3f%n", Math.sin(radianes));
        System.out.printf("cos(60) = %.3f%n", Math.cos(radianes));
        System.out.printf("tan(45) = %.3f%n", Math.tan(Math.toRadians(45)));
    }
}
