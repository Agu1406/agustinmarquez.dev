package ev1.ut2_controlflujometodos.u05repaso.ejercicios.resueltos;

/**
 * OBJETIVO: Recorre con un for el String "programacion", cuenta las vocales con if y muestra el total.
 *
 * SOLUCIÓN: Un for recorre cada posicion del texto con charAt; un if compara la letra (en minuscula) con a, e, i, o, u y suma al contador de vocales.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 29/05/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E08_ForConIfVocales_Resuelto {

    public static void main(String[] args) {
        String texto;
        int vocales;
        int posicion;
        char letra;

        texto = "programacion";
        vocales = 0;

        for (posicion = 0; posicion < texto.length(); posicion++) {
            letra = Character.toLowerCase(texto.charAt(posicion));
            if (letra == 'a' || letra == 'e' || letra == 'i' || letra == 'o' || letra == 'u') {
                vocales++;
            }
        }
        System.out.println("Vocales: " + vocales);
    }
}
