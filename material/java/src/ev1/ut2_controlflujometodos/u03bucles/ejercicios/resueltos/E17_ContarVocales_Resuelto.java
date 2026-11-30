package ev1.ut2_controlflujometodos.u03bucles.ejercicios.resueltos;

/**
 * <p><b>OBJETIVO:</b> Usa un do-while para contar las vocales de la palabra desarrollo y muestra Vocales: con el total.</p>
 *
 * <br>
 *
 * <p><b>SOLUCIÓN:</b> Se recorre la palabra con charAt. Cada vocal suma 1. Hay 5.</p>
 *
 * @author Agustin. A. Marquez. Pina
 * @since 29/04/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://www.agustinmarquez.dev">Sitio web</a>
 */

public class E17_ContarVocales_Resuelto {
    public static void main(String[] args) {
        String palabra = "desarrollo";
        int posicion = 0;
        int vocales = 0;
        char letra;
        do {
            letra = Character.toLowerCase(palabra.charAt(posicion));
            if (letra == 'a' || letra == 'e' || letra == 'i' || letra == 'o' || letra == 'u') {
                vocales++;
            }
            posicion++;
        } while (posicion < palabra.length());
        System.out.println("Vocales: " + vocales);
    }
}
