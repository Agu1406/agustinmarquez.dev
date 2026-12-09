package ev3.ut9_programacionfuncional.pf.u01lambda.teoria;

/**
 * Teoria: indice de UT9, programacion funcional en Java (EV3).
 *
 * Que es la programacion funcional: un estilo donde el calculo se expresa como
 * composicion de funciones y transformaciones sobre datos, en lugar de ir modificando
 * variables paso a paso con bucles. No significa "sin clases ni objetos": en Java
 * convive con la orientacion a objetos.
 *
 * Por que la vemos: desde Java 8 el lenguaje incorpora lambda, interfaces funcionales,
 * Optional y Stream API para escribir codigo mas expresivo al filtrar, transformar,
 * sumar, buscar u ordenar colecciones. El BOE (RA6 j) pide dominar operaciones
 * agregadas sobre colecciones y los streams encajan con ese objetivo.
 *
 * Por que no sustituye todo lo que ya sabes: Java sigue siendo hibrido. Los bucles for,
 * los ArrayList mutables y los if/else siguen siendo validos y a veces mas claros. La
 * programacion funcional aporta valor cuando reduces ruido mecanico (indices, listas
 * temporales) y cuando quieres codigo mas facil de razonar y de testear.
 *
 * Orden de UT9, subtema a subtema:
 * 1. u01lambda: expresiones lambda, interfaces funcionales y referencias a metodos.
 * 2. u02streams: pipelines sobre colecciones (generar, filtrar, buscar, reducir).
 * 3. u03optional: Optional y composicion de funciones.
 * 4. u04principios: pureza, inmutabilidad, orden superior, currying, recursion, monadas.
 * 5. u05repaso: ejercicios que mezclan todo lo anterior y practicas TPP EPIG.
 *
 * Practicas TPP EPIG: cada subtema guarda las suyas en su carpeta practicas/
 * (sesion 1 en u01lambda, sesiones 2 y 4 en u02streams, sesion 3 en u03optional y
 * sesion 5 en u05repaso). Los ejercicios sueltos de universidad llevan el prefijo Uni
 * en su nombre dentro de ejercicios/.
 *
 * Prerrequisitos: EV2 colecciones (List, bucles). Opcional: UT6 concurrencia para
 * parallelStream.
 *
 * Guion de clase: ejecuta este main al abrir UT9 y recorre el indice en voz alta. Cada
 * carpeta teoria/ explica primero el concepto en el JavaDoc y despues lo demuestra con
 * codigo ejecutable.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 03/06/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class U01_ProgramacionFuncional {

    private U01_ProgramacionFuncional() {
    }

    public static void main(String[] args) {
        System.out.println("UT9 Programacion funcional en Java");
        System.out.println("Diapos del modulo: src/ev3/ut9_programacionfuncional/pf/teoria/madrid-iesarquitectoventurarodriguez-functional-prog-teoria.pdf");
        System.out.println();
        System.out.println("[1] - u01lambda    -> ev3/ut9_programacionfuncional/pf/u01lambda/teoria/");
        System.out.println("[2] - u02streams   -> ev3/ut9_programacionfuncional/pf/u02streams/teoria/");
        System.out.println("[3] - u03optional  -> ev3/ut9_programacionfuncional/pf/u03optional/teoria/");
        System.out.println("[4] - u04principios -> ev3/ut9_programacionfuncional/pf/u04principios/teoria/");
        System.out.println("[5] - u05repaso    -> ev3/ut9_programacionfuncional/pf/u05repaso/ejercicios/");
        System.out.println();
        System.out.println("Practicas TPP (paquete = ruta bajo src/):");
        System.out.println("  Sesion 1   -> pf/u01lambda/practicas/valencianaepigtppsesion1/");
        System.out.println("  Sesion 2+4 -> pf/u02streams/practicas/valencianaepigtppsesion2 y sesion4/");
        System.out.println("  Sesion 3   -> pf/u03optional/practicas/valencianaepigtppsesion3/");
        System.out.println("  Sesion 5   -> pf/u05repaso/practicas/valencianaepigtppsesion5/");
        System.out.println();
        System.out.println("Lee el JavaDoc de cada archivo de teoria antes de ejecutar la demo.");
    }
}
