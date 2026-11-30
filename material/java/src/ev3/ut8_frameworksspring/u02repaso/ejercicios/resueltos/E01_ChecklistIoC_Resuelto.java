package ev3.ut8_frameworksspring.u02repaso.ejercicios.resueltos;

/**
 * OBJETIVO: Imprime un checklist de IoC (3 puntos) y un mini ejemplo.
 *
 * SOLUCIÓN: Tres puntos pedagogicos + Map como contenedor.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E01_ChecklistIoC_Resuelto {
    public static void main(String[] args) {
        System.out.println("1 Quien crea el objeto?");
        System.out.println("2 Quien inyecta dependencias?");
        System.out.println("3 Donde se configura el bean?");
        java.util.Map<String, Object> contenedor = new java.util.HashMap<>();
        contenedor.put("saludo", "hola");
        System.out.println(contenedor.get("saludo"));
    }
}
