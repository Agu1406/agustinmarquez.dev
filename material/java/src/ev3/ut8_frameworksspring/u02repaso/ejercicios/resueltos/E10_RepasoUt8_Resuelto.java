package ev3.ut8_frameworksspring.u02repaso.ejercicios.resueltos;

/**
 * OBJETIVO: Mini app con Map + servicio inyectado.
 *
 * SOLUCIÓN: Flujo completo.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E10_RepasoUt8_Resuelto {
    public static void main(String[] args) {
        java.util.Map<String, Object> contenedor = new java.util.HashMap<>();
        contenedor.put("msg", "UT8 listo");
        System.out.println(contenedor.get("msg"));
    }
}
