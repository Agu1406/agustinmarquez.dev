package ev3.ut6_pooavanzadaestructuras.u07repaso.ejercicios.resueltos;

/**
 * OBJETIVO: Object[] mixto.
 *
 * SOLUCIÓN: Repaso
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>

 */
public class E10_RepasoUt6_Resuelto {
    public static void main(String[] args) {
        Object[] mix = { "texto", 42, new Object() };
        int indice;
        for (indice = 0; indice < mix.length; indice++) {
            System.out.println(mix[indice].getClass().getSimpleName());
        }
    }
}
