package ev2.EX2.E15_ExamenRA246.E02_IgualdadFicha;

/**
 * Enunciado: enunciado.md.
 *
 * OBJETIVO: equals por id; == es identidad.
 *
 * SOLUCION: equals compara id; dos new distintos -> == false.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 07/12/2026
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class Done {

    public static void main(String[] args) {
        FichaHecha una;
        FichaHecha otra;
        String verdict;

        una = new FichaHecha("A1");
        otra = new FichaHecha("A1");
        verdict = !(una == otra) ? "OK" : "ERRO";
        System.out.println("== mismo id -> " + (una == otra) + " [" + verdict + "]");

        verdict = una.equals(otra) ? "OK" : "ERRO";
        System.out.println("equals mismo id -> " + una.equals(otra)
                + " [" + verdict + "]");
    }
}

class FichaHecha {
    private final String id;

    FichaHecha(String id) {
        this.id = id;
    }

    @Override
    public boolean equals(Object other) {
        FichaHecha otra;

        if (this == other) {
            return true;
        }
        if (!(other instanceof FichaHecha)) {
            return false;
        }
        otra = (FichaHecha) other;
        return id.equals(otra.id);
    }

    @Override
    public int hashCode() {
        return id.hashCode();
    }
}
