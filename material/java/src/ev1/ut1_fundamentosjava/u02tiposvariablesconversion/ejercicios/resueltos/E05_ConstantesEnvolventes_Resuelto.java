package ev1.ut1_fundamentosjava.u02tiposvariablesconversion.ejercicios.resueltos;

/**
 * <p><b>OBJETIVO:</b> Sin escribir ningun numero a mano, imprime con las constantes de las
 * envolventes el maximo de {@code Byte}, el minimo de {@code Short}, el maximo de
 * {@code Integer}, el maximo de {@code Long} y el maximo de {@code Double}. Usa el formato
 * {@code Clase.MAX_VALUE} o {@code Clase.MIN_VALUE}.</p>
 *
 * <br>
 *
 * <p><b>SOLUCIÓN:</b> Cada envolvente guarda sus limites en {@code MAX_VALUE} y
 * {@code MIN_VALUE}. Se leen directamente con el nombre de la clase, sin crear ninguna
 * variable.</p>
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://www.agustinmarquez.dev">Sitio web</a>
 */
public class E05_ConstantesEnvolventes_Resuelto {
    public static void main(String[] args) {
        System.out.println(Byte.MAX_VALUE);
        System.out.println(Short.MIN_VALUE);
        System.out.println(Integer.MAX_VALUE);
        System.out.println(Long.MAX_VALUE);
        System.out.println(Double.MAX_VALUE);
    }
}
