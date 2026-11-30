package ev3.ut9_programacionfuncional.pf.u04principios.ejercicios.resueltos;

// ArrayList mutable: permite sort in-place y reordenar elementos en memoria.
import java.util.ArrayList;
// Tipo List y factory List.of para crear secuencias fijas de elementos.
import java.util.List;
// Collectors materializa el stream en coleccion, String u otro tipo segun el terminal elegido.
import java.util.stream.Collectors;

/**
 * OBJETIVO: Transforma src a mayusculas creando dst solo con map+collect (sin forEach que muta
 * dst).
 *
 * SOLUCIÓN: dst se obtiene directamente del pipeline map/collect e imprime [A, B]. Conceptos:
 * forEach no debe construir colecciones; map expresa transformacion elemento a elemento; collect
 * como unica materializacion.
 * Salida al ejecutar main:
 * [A, B]
 *
 * @author Agustin. A. Marquez. Pina
 * @since 03/06/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E03_ForEachMaloACollect_Resuelto {
    public static void main(String[] args) {
        // Lista src inmutable de dos caracteres; punto de partida del pipeline map/collect.
        List<String> src = List.of("a", "b");
        // Patron correcto: map+collect en lugar de forEach con add externo.
        List<String> dst = src.stream().map(String::toUpperCase).collect(Collectors.toList());
        // Muestra [A, B]: destino obtenido funcionalmente sin mutar listas auxiliares.
        System.out.println(dst);
    }
}
