package ev2.EX2.E13_ExamenRA246.E03_CodigoProducto;

/**
 * Enunciado: enunciado.md.
 *
 * OBJETIVO: completar la clase Codigo (constructor, toString, equals).
 *
 * SOLUCION: strip + mayusculas; vacio lanza IllegalArgumentException;
 * equals por valor.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 07/12/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class Done {

    public static void main(String[] args) {
        CodigoResuelto primero;
        CodigoResuelto segundo;
        CodigoResuelto tercero;
        boolean iguales;
        String verdict;

        primero = new CodigoResuelto(" ab ");
        verdict = "AB".equals(primero.toString()) ? "OK" : "ERRO";
        System.out.println("new Codigo(\" ab \") -> \"" + primero
                + "\" [" + verdict + "]");

        segundo = new CodigoResuelto("AB");
        iguales = primero.equals(segundo);
        verdict = iguales ? "OK" : "ERRO";
        System.out.println("equals AB / AB -> " + iguales
                + " [" + verdict + "]");

        tercero = new CodigoResuelto("CD");
        iguales = primero.equals(tercero);
        verdict = !iguales ? "OK" : "ERRO";
        System.out.println("equals AB / CD -> " + iguales
                + " [" + verdict + "]");

        try {
            new CodigoResuelto("   ");
            System.out.println("vacio -> sin excepcion [ERRO]");
        } catch (IllegalArgumentException ex) {
            verdict = "Codigo vacio".equals(ex.getMessage()) ? "OK" : "ERRO";
            System.out.println("vacio -> IllegalArgumentException ["
                    + verdict + "]");
        }
    }
}

class CodigoResuelto {

    private final String value;

    CodigoResuelto(String value) {
        String normalizado;

        if (value == null) {
            throw new IllegalArgumentException("Codigo vacio");
        }
        normalizado = value.trim().toUpperCase();
        if (normalizado.isEmpty()) {
            throw new IllegalArgumentException("Codigo vacio");
        }
        this.value = normalizado;
    }

    @Override
    public String toString() {
        return value;
    }

    @Override
    public boolean equals(Object other) {
        CodigoResuelto otro;

        if (this == other) {
            return true;
        }
        if (!(other instanceof CodigoResuelto)) {
            return false;
        }
        otro = (CodigoResuelto) other;
        return value.equals(otro.value);
    }

    @Override
    public int hashCode() {
        return value.hashCode();
    }
}
