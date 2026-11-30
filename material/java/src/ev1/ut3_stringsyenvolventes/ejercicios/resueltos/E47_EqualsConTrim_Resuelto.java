package ev1.ut3_stringsyenvolventes.ejercicios.resueltos;

/**
 * OBJETIVO: Dado el texto '  si  ', compara con si usando equals, despues con trim y equals, y
 * por ultimo con trim y equalsIgnoreCase frente a SI. Muestra los tres resultados.
 *
 * SOLUCIÓN: Los espacios de los extremos hacen que equals de false. Con trim se eliminan, y
 * equalsIgnoreCase ademas ignora las mayusculas.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E47_EqualsConTrim_Resuelto {
    public static void main(String[] args) {
        String texto = "  si  ";

        System.out.println("equals directo: " + texto.equals("si"));
        System.out.println("trim y equals: " + texto.trim().equals("si"));
        System.out.println("trim y equalsIgnoreCase con SI: " + texto.trim().equalsIgnoreCase("SI"));
    }
}
