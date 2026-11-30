package ev3.ut6_pooavanzadaestructuras.u02polimorfismo.ejercicios.resueltos;

/**
 * OBJETIVO: Instrumento con tocar(); Guitarra y Piano sobrescriben.
 *
 * SOLUCIÓN: Override enlace dinamico.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>

 */
public class E02_OverrideMetodo_Resuelto {
    static class Instrumento { String tocar() { return "gen"; } }
    static class Guitarra extends Instrumento {
        String tocar() { return "guitarra"; }
    }
    static class Piano extends Instrumento {
        String tocar() { return "piano"; }
    }
    public static void main(String[] args) {
        Instrumento ref = new Guitarra();
        System.out.println(ref.tocar());
    }
}
