package ev3.ut9_programacionfuncional.pf.u04principios.ejercicios.resueltos;

// List.of fabrica listas inmutables de solo lectura, seguras como fuente de datos de prueba.
import java.util.List;
// Collectors materializa el stream en coleccion, String u otro tipo segun el terminal elegido.
import java.util.stream.Collectors;

/**
 * OBJETIVO: Pasa nombres a mayusculas con stream/collect (NO forEach con add externo). Imprime
 * mayusculas y luego la lista original sin cambios.
 *
 * SOLUCIÓN: Imprime mayusculas y confirma que names sigue en minusculas. Conceptos: Inmutabilidad
 * de fuente List.of; collect vs mutacion externa; Separacion transformacion / efecto impresion.
 * Salida al ejecutar main:
 * [ANA, BOB, CARLOS]
 * [ana, bob, carlos]
 *
 * @author Agustin. A. Marquez. Pina
 * @since 03/06/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E01_CollectSinEfectosSecundarios_Resuelto {
    public static void main(String[] args) {
        // Lista fuente en minusculas; no debe modificarse durante la transformacion funcional.
        List<String> nombres = List.of("ana", "bob", "carlos");
        // stream+collect crea upper separada; names permanece igual (sin side effects).
        List<String> upper = nombres.stream().map(String::toUpperCase).collect(Collectors.toList());
        // Muestra [ANA, BOB, CARLOS]: resultado de la transformacion funcional pura.
        System.out.println(upper);
        // Segundo println confirma que names sigue [ana, bob, carlos] sin mutacion.
        System.out.println(nombres);
    }
}
