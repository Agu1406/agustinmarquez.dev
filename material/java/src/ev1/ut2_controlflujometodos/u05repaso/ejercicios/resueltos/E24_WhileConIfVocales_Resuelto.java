package ev1.ut2_controlflujometodos.u05repaso.ejercicios.resueltos;

/**
 * OBJETIVO: Con un while recorre los caracteres de la palabra "murcielago" y muestra solo las vocales con if.
 *
 * SOLUCIÓN: Un while recorre cada posicion con charAt; un if comprueba con indexOf si la letra esta en "aeiou" y la muestra.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 29/05/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E24_WhileConIfVocales_Resuelto {

    public static void main(String[] args) {
        String palabra;
        int posicion;
        char letra;

        palabra = "murcielago";
        posicion = 0;

        while (posicion < palabra.length()) {
            letra = Character.toLowerCase(palabra.charAt(posicion));
            if ("aeiou".indexOf(letra) >= 0) {
                System.out.println("Vocal: " + letra);
            }
            posicion++;
        }
    }
}
