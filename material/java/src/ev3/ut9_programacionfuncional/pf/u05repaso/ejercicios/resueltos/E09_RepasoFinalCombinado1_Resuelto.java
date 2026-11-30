package ev3.ut9_programacionfuncional.pf.u05repaso.ejercicios.resueltos;

// Tipo List y factory List.of para crear secuencias fijas de elementos.
import java.util.List;
// Collectors materializa el stream en coleccion, String u otro tipo segun el terminal elegido.
import java.util.stream.Collectors;

/**
 * OBJETIVO: De items filtra cadenas de al menos 2 caracteres, pasa a mayusculas e imprime (ab y
 * cde, no f).
 *
 * SOLUCIÓN: Imprime [AB, CDE]. Conceptos: Repaso filter map collect; Criterio longitud minima;
 * Transformacion toUpperCase.
 * Salida al ejecutar main:
 * [AB, CDE]
 *
 * @author Agustin. A. Marquez. Pina
 * @since 03/06/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E09_RepasoFinalCombinado1_Resuelto {
    public static void main(String[] args) {
        // Tres cadenas de distinta longitud; "f" quedara fuera por filter length>=2.
        List<String> items = List.of("ab", "cde", "f");
        // filter + map toUpperCase + collect: [AB, CDE] excluyendo la f de un caracter.
        List<String> listaResultado = items.stream().filter(texto -> texto.length() >= 2).map(String::toUpperCase).collect(Collectors.toList());
        // Muestra resultado transformado en consola (lista o valor segun el ejercicio).
        System.out.println(listaResultado);
    }
}
