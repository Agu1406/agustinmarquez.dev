package ev3.ut8_frameworksspring.u01spring.ejercicios.resueltos;

/**
 * OBJETIVO: Detecta un bean ausente y muestra un mensaje claro.
 *
 * SOLUCIÓN: containsKey antes de get.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/agustinmarquez.dev">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E04_BeanNoRegistrado_Resuelto {
    public static void main(String[] args) {
        java.util.Map<String, Object> contenedor;
        String nombre;
        contenedor = new java.util.HashMap<>();
        nombre = "pagos";
        if (!contenedor.containsKey(nombre)) {
            System.out.println("Bean no registrado: " + nombre);
        }
    }
}
