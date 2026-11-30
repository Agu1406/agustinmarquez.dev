package ev3.ut8_frameworksspring.u02repaso.ejercicios.resueltos;

/**
 * OBJETIVO: Falla claro si falta un bean.
 *
 * SOLUCIÓN: containsKey.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E07_ErrorBeanFaltante_Resuelto {
    public static void main(String[] args) {
        java.util.Map<String, Object> beans = new java.util.HashMap<>();
        if (!beans.containsKey("mail")) {
            System.out.println("Falta bean mail");
        }
    }
}
