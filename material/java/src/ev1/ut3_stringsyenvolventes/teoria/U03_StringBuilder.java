package ev1.ut3_stringsyenvolventes.teoria;

/**
 * Teoria: {@link StringBuilder} mutable.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 13/12/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/agustinmarquez.dev">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class U03_StringBuilder {

    public static void main(String[] args) {
        StringBuilder constructor;
        StringBuilder editable;
        StringBuilder enBucle;
        String conMas;
        int numero;

        constructor = new StringBuilder();
        editable = new StringBuilder("Hola mundo");
        enBucle = new StringBuilder();
        conMas = "";

        constructor.append("Hola").append(' ').append("mundo").append('!');
        System.out.println("StringBuilder: " + constructor);

        editable.insert(4, " bello");
        editable.delete(4, 10);
        editable.setCharAt(0, 'h');
        editable.replace(5, 10, "Java");
        editable.deleteCharAt(editable.length() - 1);
        editable.reverse();
        System.out.println("editable final: " + editable);

        for (numero = 1; numero <= 5; numero++) {
            conMas += numero;
            if (numero < 5) {
                conMas += ", ";
            }
        }
        System.out.println("Con += (String): " + conMas);

        enBucle.append("Numeros: ");
        for (numero = 1; numero <= 5; numero++) {
            enBucle.append(numero);
            if (numero < 5) {
                enBucle.append(", ");
            }
        }
        System.out.println("Con StringBuilder: " + enBucle);
    }
}
