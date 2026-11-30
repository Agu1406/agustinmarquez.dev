package ev1.ut3_stringsyenvolventes.ejercicios.resueltos;

/**
 * OBJETIVO: Dado el array 12, abc, 7, 3.5 y -4, intenta convertir cada texto con
 * Integer.parseInt dentro de un try y catch. Cuenta cuantos son validos y suma sus valores.
 *
 * SOLUCIÓN: Si parseInt lanza NumberFormatException, el catch muestra el aviso y el texto no se
 * cuenta. Validos: 12, 7 y -4, que suman 15.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E39_ValidarTextosNumericos_Resuelto {
    public static void main(String[] args) {
        String[] textos = {"12", "abc", "7", "3.5", "-4"};
        int validos = 0;
        int suma = 0;
        int valor;
        int posicion;

        for (posicion = 0; posicion < textos.length; posicion++) {
            try {
                valor = Integer.parseInt(textos[posicion]);
                validos++;
                suma += valor;
            } catch (NumberFormatException excepcion) {
                System.out.println("No es un entero: " + textos[posicion]);
            }
        }
        System.out.println("Validos: " + validos);
        System.out.println("Suma: " + suma);
    }
}
