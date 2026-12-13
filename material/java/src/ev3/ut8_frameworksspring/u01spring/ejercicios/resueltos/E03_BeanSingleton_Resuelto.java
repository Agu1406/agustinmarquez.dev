package ev3.ut8_frameworksspring.u01spring.ejercicios.resueltos;

/**
 * OBJETIVO: Demuestra que el mismo bean se reutiliza (misma instancia).
 *
 * SOLUCIÓN: Mapa como contenedor; dos get del mismo nombre.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/agustinmarquez.dev">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E03_BeanSingleton_Resuelto {
    public static void main(String[] args) {
        java.util.Map<String, Object> contenedor;
        Object bean;
        contenedor = new java.util.HashMap<>();
        bean = new Object();
        contenedor.put("servicio", bean);
        Object primero = contenedor.get("servicio"), segundo = contenedor.get("servicio");
        System.out.println(primero == segundo);
    }
}
