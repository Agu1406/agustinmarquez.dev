package ev1.ut2_controlflujometodos.u01operadoresybasicos.ejercicios.resueltos;

/**
 * <p><b>OBJETIVO:</b> Con el número -3.14159, muestra su valor absoluto con {@code Math.abs}
 * y el número redondeado a dos decimales.</p>
 *
 * <br>
 *
 * <p><b>SOLUCIÓN:</b> {@code Math.round(x * 100) / 100.0} redondea a dos decimales.
 * Salen 3.14159 y -3.14.</p>
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://www.agustinmarquez.dev">Sitio web</a>
 */
public class E50_ValorAbsolutoYDosDecimales_Resuelto {
    public static void main(String[] args) {
        double numero = -3.14159;

        System.out.println(Math.abs(numero));
        System.out.println(Math.round(numero * 100) / 100.0);
    }
}
