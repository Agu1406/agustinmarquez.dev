package ev2.EX2.E16_ExamenRA246.E03_PlazaGaraje;

/**
 * Enunciado: enunciado.md.
 *
 * OBJETIVO: Plaza con MAX_PISO y validacion.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 07/12/2026
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class Main {

    public static void main(String[] args) {
        Plaza plaza;
        String verdict;

        plaza = new Plaza(3);
        verdict = plaza.getPiso() == 3 ? "OK" : "ERRO";
        System.out.println("piso 3 -> " + plaza.getPiso() + " [" + verdict + "]");

        try {
            new Plaza(9);
            System.out.println("piso 9 -> sin excepcion [ERRO]");
        } catch (IllegalArgumentException ex) {
            verdict = "Piso no valido".equals(ex.getMessage()) ? "OK" : "ERRO";
            System.out.println("piso 9 -> IllegalArgumentException [" + verdict + "]");
        }
    }
}

class Plaza {
    public static final int MAX_PISO = 5;
    private int piso;

    Plaza(int piso) {
        this.piso = piso;
    }

    int getPiso() {
        return piso;
    }
}
