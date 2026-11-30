package ev1.ut3_stringsyenvolventes.ejercicios.resueltos;

/**
 * OBJETIVO: Con un StringBuilder une Hola, un espacio, mundo y !. Con otro, escribe Numeros: y
 * los enteros del 1 al 5 separados por coma.
 *
 * SOLUCIÓN: append modifica el mismo objeto y toString obtiene el texto. En el segundo ejemplo
 * la coma se anade solo si el numero no es el ultimo.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 14/06/2025
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E21_StringBuilder_Resuelto {
    public static void main(String[] args) {
        StringBuilder saludo = new StringBuilder();
        StringBuilder numeros = new StringBuilder();
        int numero;

        saludo.append("Hola");
        saludo.append(" ");
        saludo.append("mundo");
        saludo.append("!");
        System.out.println("Resultado: " + saludo.toString());
        numeros.append("Numeros: ");
        for (numero = 1; numero <= 5; numero++) {
            numeros.append(numero);
            if (numero < 5) {
                numeros.append(", ");
            }
        }
        System.out.println(numeros.toString());
    }
}
