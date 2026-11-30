package ev1.ut3_stringsyenvolventes.teoria;

/**
 * Teoria 3.1: la clase {@link String} en Java y su inmutabilidad.
 *
 * Objetivo: entender que un {@code String} no cambia de contenido tras crearse. Operaciones
 * como {@code +}, {@code +=} o {@code concat} generan objetos nuevos. Distinguir una referencia
 * que cambia de un objeto que se modifica, y ver el pool de literales de forma breve.
 *
 * Siguiente bloque: {@link U02_MetodosString}. Practica del bloque en
 * {@code ejercicios/pendientes} y {@code ejercicios/resueltos}, del E01 al E10.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 08/08/2026
 * @see U02_MetodosString
 * @see U03_StringBuilder
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class U01_StringInmutabilidad {

    public static void main(String[] args) {
        String original = "Hola";
        String referenciaMisma = original;
        String concatenado;
        String conMas;
        String nombre1 = "Daniel";
        String nombre2 = "Agustin";
        String literalA = "Ana";
        String literalB = "Ana";
        String conNew = new String("Ana");

        // concat y + no modifican original: crean otro String
        concatenado = original.concat(" mundo");
        conMas = original + "!";
        System.out.println("original:     " + original);
        System.out.println("concatenado:  " + concatenado);
        System.out.println("con +:        " + conMas);
        System.out.println("original intacto: " + original.equals("Hola"));

        /*
         * += reserva un String nuevo en RAM (por ejemplo "Daniel" + " Masso" -> "Daniel Masso")
         * y el recolector puede liberar el literal antiguo cuando ya no hay referencias.
         */
        nombre1 += " Masso";
        System.out.println("tras +=: " + nombre1);

        /*
         * concat tambien crea un String nuevo; si no se guarda el resultado,
         * el original sigue igual (error tipico en clase).
         */
        nombre2.concat(" Pina");
        System.out.println("concat sin asignar (sigue Agustin): " + nombre2);
        nombre2 = nombre2.concat(" Pina");
        System.out.println("concat asignado: " + nombre2);

        // Literales iguales suelen compartir la misma referencia (string pool)
        System.out.println("literalA == literalB: " + (literalA == literalB));
        System.out.println("literalA == conNew:   " + (literalA == conNew));
        System.out.println("literalA.equals(conNew): " + literalA.equals(conNew));

        // == compara referencia; equals compara contenido
        System.out.println("original == referenciaMisma: " + (original == referenciaMisma));
    }
}
