package ev3.ut9_programacionfuncional.pf.u05repaso.teoria;

/**
 * Teoria: repaso final de UT9 antes de los ejercicios de u05repaso.
 *
 * Para que sirve este archivo: es un checklist de conceptos antes de {@code ejercicios/}.
 * Las diapos de UT9 estan en {@code pf/teoria/madrid-iesarquitectoventurarodriguez-functional-prog-teoria.pdf}. El indice general
 * de la unidad esta en {@code u01lambda/teoria/U01_ProgramacionFuncional.java}.
 *
 * Que repasar en cada subtema:
 * 1. u01lambda: que es una lambda, su sintaxis y por que sustituye a la clase anonima.
 * 2. u02streams: pipeline, intermedias frente a terminales, pereza y collect.
 * 3. u03optional: evitar null, orElse y map.
 * 4. u04principios: pureza, collect frente a forEach mas add, List.of inmutable.
 *
 * Extra recomendado: reduce, composicion (andThen, Predicate.and) y parallelStream si
 * viste UT6.
 *
 * Guion de clase: lee el JavaDoc de cada archivo de teoria, ejecuta su demo y solo
 * entonces marca el punto mentalmente antes de pasar a los ejercicios.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 03/06/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class U01_RepasoProgramacionFuncional {

    private U01_RepasoProgramacionFuncional() {
    }

    public static void main(String[] args) {
        System.out.println("=== Repaso UT9 Programacion funcional ===");
        System.out.println("[ ] u01lambda/teoria/U02_Lambda.java                       - que es lambda y por que");
        System.out.println("[ ] u02streams/teoria/U01_StreamsFundamentos.java          - stream frente a bucles");
        System.out.println("[ ] u03optional/teoria/U01_Optional.java                   - Optional frente a null");
        System.out.println("[ ] u04principios/teoria/U02_FuncionesPurasyInmutabilidad.java - pureza y collect");
        System.out.println();
        System.out.println("Extra: U06_StreamsReduce, U02_ComposicionFuncional, U07_StreamsParalelos");
        System.out.println();
        System.out.println("Cuando marques todo, pasa a u05repaso/ejercicios/");
    }
}
