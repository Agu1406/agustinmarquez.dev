package ev3.ut6_pooavanzadaestructuras.u05coleccionesestructuras.ejercicios.resueltos;

/**
 * OBJETIVO: Cuenta frecuencias de palabras con Map.
 *
 * SOLUCIÓN: HashMap e incremento por clave.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/agustinmarquez.dev">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E01_FrecuenciaMap_Resuelto {
    public static void main(String[] args) {
        String[] palabras;
        java.util.Map<String, Integer> frecuencias;
        palabras = new String[] { "hola", "mundo", "hola", "java" };
        frecuencias = new java.util.HashMap<>();
        for (String palabra : palabras) {
            int actual = frecuencias.getOrDefault(palabra, 0);
            frecuencias.put(palabra, actual + 1);
        }
        System.out.println(frecuencias);
    }
}
