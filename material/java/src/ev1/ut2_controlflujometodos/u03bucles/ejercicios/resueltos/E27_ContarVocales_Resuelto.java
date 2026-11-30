package ev1.ut2_controlflujometodos.u03bucles.ejercicios.resueltos;

/**
 * <p><b>OBJETIVO:</b> Usa un for para contar las vocales de la palabra programacion y muestra Vocales: con el total.</p>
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

public class E27_ContarVocales_Resuelto {
    public static void main(String[] args) {
        String palabra = "programacion";
        int vocales = 0;
        char letra;
        for (int posicion = 0; posicion < palabra.length(); posicion++) {
            letra = Character.toLowerCase(palabra.charAt(posicion));
            if (letra == 'a' || letra == 'e' || letra == 'i' || letra == 'o' || letra == 'u') {
                vocales++;
            }
        }
        System.out.println("Vocales: " + vocales);
    }
}
