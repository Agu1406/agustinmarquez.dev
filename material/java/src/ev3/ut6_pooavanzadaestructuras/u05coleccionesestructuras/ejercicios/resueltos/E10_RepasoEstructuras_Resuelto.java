package ev3.ut6_pooavanzadaestructuras.u05coleccionesestructuras.ejercicios.resueltos;

/**
 * OBJETIVO: Repaso: Map frecuencias + Set unicos sobre la misma entrada.
 *
 * SOLUCIÓN: Combina HashMap y HashSet.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/agustinmarquez.dev">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E10_RepasoEstructuras_Resuelto {
    public static void main(String[] args) {
        String[] entrada;
        java.util.Set<String> unicos;
        java.util.Map<String, Integer> frec;
        entrada = new String[] { "uno", "dos", "uno" };
        unicos = new java.util.HashSet<>();
        frec = new java.util.HashMap<>();
        for (String valor : entrada) {
            unicos.add(valor);
            frec.put(valor, frec.getOrDefault(valor, 0) + 1);
        }
        System.out.println(unicos);
        System.out.println(frec);
    }
}
