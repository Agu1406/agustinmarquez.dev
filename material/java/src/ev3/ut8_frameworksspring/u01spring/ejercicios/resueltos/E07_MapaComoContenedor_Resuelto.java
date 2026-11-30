package ev3.ut8_frameworksspring.u01spring.ejercicios.resueltos;

/**
 * OBJETIVO: Registra dos beans en un Map y recuperalos.
 *
 * SOLUCIÓN: put/get tipado con cast.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E07_MapaComoContenedor_Resuelto {
    public static void main(String[] args) {
        java.util.Map<String, Object> contenedor = new java.util.HashMap<>();
        contenedor.put("saludo", "hola");
        contenedor.put("version", 1);
        System.out.println(contenedor.get("saludo"));
        System.out.println(contenedor.get("version"));
    }
}
