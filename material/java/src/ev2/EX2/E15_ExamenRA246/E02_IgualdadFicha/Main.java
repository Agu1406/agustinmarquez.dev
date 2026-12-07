package ev2.EX2.E15_ExamenRA246.E02_IgualdadFicha;

/**
 * Enunciado: enunciado.md.
 *
 * OBJETIVO: equals por id; == es identidad.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 07/12/2026
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class Main {

    public static void main(String[] args) {
        Ficha una;
        Ficha otra;
        String verdict;

        una = new Ficha("A1");
        otra = new Ficha("A1");
        verdict = !(una == otra) ? "OK" : "ERRO";
        System.out.println("== mismo id -> " + (una == otra) + " [" + verdict + "]");

        verdict = una.equals(otra) ? "OK" : "ERRO";
        System.out.println("equals mismo id -> " + una.equals(otra)
                + " [" + verdict + "]");
    }
}

class Ficha {
    private String id;

    Ficha(String id) {
        this.id = id;
    }

    @Override
    public boolean equals(Object other) {
        return false;
    }

    @Override
    public int hashCode() {
        return 0;
    }
}
