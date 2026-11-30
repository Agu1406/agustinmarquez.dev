package ev1.ut3_stringsyenvolventes.teoria;

/**
 * Teoria 3.3: {@link StringBuilder} para construir textos sin crear objetos de mas.
 *
 * Objetivo: ver que {@code StringBuilder} es mutable. {@code append} modifica el mismo objeto,
 * {@code insert}, {@code delete}, {@code deleteCharAt}, {@code replace}, {@code setCharAt} y
 * {@code reverse} tambien. En bucles con muchas concatenaciones evita crear un {@code String}
 * nuevo en cada vuelta, a diferencia de {@code +=} con {@code String}.
 *
 * Bloque anterior: {@link U02_MetodosString}. Siguiente: {@link U04_Envolventes}.
 * Practica del bloque en {@code ejercicios/pendientes} y {@code ejercicios/resueltos},
 * del E21 al E30.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 08/08/2026
 * @see U01_StringInmutabilidad
 * @see U02_MetodosString
 * @see U04_Envolventes
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class U03_StringBuilder {

    public static void main(String[] args) {
        StringBuilder constructor = new StringBuilder();
        StringBuilder editable = new StringBuilder("Hola mundo");
        StringBuilder enBucle = new StringBuilder();
        String conMas = "";
        int numero;

        /*
         * StringBuilder no crea un String nuevo en cada modificacion:
         * usa un buffer mutable y al final se obtiene el texto con toString().
         */
        constructor.append("Hola");
        constructor.append(' ');
        constructor.append("mundo");
        constructor.append('!');
        System.out.println("StringBuilder: " + constructor.toString());

        // Otros metodos que modifican el mismo objeto
        editable.insert(4, " bello");
        System.out.println("insert: " + editable);
        editable.delete(4, 10);
        System.out.println("delete: " + editable);
        editable.setCharAt(0, 'h');
        System.out.println("setCharAt: " + editable);
        editable.replace(5, 10, "Java");
        System.out.println("replace: " + editable);
        editable.deleteCharAt(editable.length() - 1);
        System.out.println("deleteCharAt: " + editable);
        System.out.println("reverse: " + editable.reverse());

        // Contraste: += con String crea objetos intermedios en cada vuelta
        for (numero = 1; numero <= 5; numero++) {
            conMas += numero;
            if (numero < 5) {
                conMas += ", ";
            }
        }
        System.out.println("Con += (String): " + conMas);

        // Preferible en bucles: un solo buffer mutable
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
