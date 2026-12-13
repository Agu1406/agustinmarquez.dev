package ev1.ut3_stringsyenvolventes.teoria;

/**
 * Teoria: inmutabilidad de {@link String}.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 13/12/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/agustinmarquez.dev">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class U01_StringInmutabilidad {

    public static void main(String[] args) {
        String original;
        String referenciaMisma;
        String concatenado;
        String conMas;
        String nombre1;
        String nombre2;
        String literalA;
        String literalB;
        String conNew;

        original = "Hola";
        referenciaMisma = original;
        concatenado = original.concat(" mundo");
        conMas = original + "!";
        System.out.println("original: " + original);
        System.out.println("concatenado: " + concatenado);
        System.out.println("con +: " + conMas);

        nombre1 = "Daniel";
        nombre2 = "Agustin";
        nombre1 += " Masso";
        System.out.println("tras +=: " + nombre1);
        nombre2.concat(" Pina");
        System.out.println("concat sin asignar: " + nombre2);
        nombre2 = nombre2.concat(" Pina");
        System.out.println("concat asignado: " + nombre2);

        literalA = "Ana";
        literalB = "Ana";
        conNew = new String("Ana");
        System.out.println("literalA == literalB: " + (literalA == literalB));
        System.out.println("literalA == conNew: " + (literalA == conNew));
        System.out.println("literalA.equals(conNew): " + literalA.equals(conNew));
        System.out.println("original == referenciaMisma: " + (original == referenciaMisma));
    }
}
