package ev2.EX2.E15_ExamenRA246.E01_AliasContador;

/**
 * Enunciado: enunciado.md.
 *
 * OBJETIVO: demostrar alias devolviendo 5 tras dos sumas.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 07/12/2026
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class Main {

    public static int trasAlias() {
        return 0;
    }

    public static void main(String[] args) {
        int result;
        String verdict;

        result = trasAlias();
        verdict = result == 5 ? "OK" : "ERRO";
        System.out.println("trasAlias -> " + result + " [" + verdict + "]");
    }
}

class Contador {
    int valor;

    void suma(int cantidad) {
        valor = valor + cantidad;
    }
}
