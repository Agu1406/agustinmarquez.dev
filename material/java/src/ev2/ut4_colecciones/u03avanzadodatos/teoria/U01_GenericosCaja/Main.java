package ev2.ut4_colecciones.u03avanzadodatos.teoria.U01_GenericosCaja;

/**
 * Genericos: clase {@code Caja<T>}.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 13/12/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/agustinmarquez.dev">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class Main {

    public static void main(String[] args) {
        Caja<String> texto;
        Caja<Integer> numero;

        texto = new Caja<>();
        numero = new Caja<>();
        texto.guardar("Hola");
        numero.guardar(42);
        System.out.println(texto.obtener());
        System.out.println(numero.obtener());
    }
}
