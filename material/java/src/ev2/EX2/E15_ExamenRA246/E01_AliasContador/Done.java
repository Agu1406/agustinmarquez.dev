package ev2.EX2.E15_ExamenRA246.E01_AliasContador;

/**
 * Enunciado: enunciado.md.
 *
 * OBJETIVO: demostrar alias devolviendo 5 tras dos sumas.
 *
 * SOLUCION: b = a; suma 3 y 2 sobre el mismo objeto.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 07/12/2026
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class Done {

    public static int trasAlias() {
        ContadorHecho primero;
        ContadorHecho alias;

        primero = new ContadorHecho();
        alias = primero;
        primero.suma(3);
        alias.suma(2);
        return primero.valor;
    }

    public static void main(String[] args) {
        int result;
        String verdict;

        result = trasAlias();
        verdict = result == 5 ? "OK" : "ERRO";
        System.out.println("trasAlias -> " + result + " [" + verdict + "]");
    }
}

class ContadorHecho {
    int valor;

    void suma(int cantidad) {
        valor = valor + cantidad;
    }
}
