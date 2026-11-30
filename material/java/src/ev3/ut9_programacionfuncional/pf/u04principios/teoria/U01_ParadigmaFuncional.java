package ev3.ut9_programacionfuncional.pf.u04principios.teoria;

/**
 * Teoria: que es la programacion funcional (PDF diapos 3-6).
 *
 * Que es el paradigma funcional: un enfoque donde el programa se entiende como
 * evaluacion de funciones y transformacion de datos inmutables, minimizando el estado
 * mutable y los efectos secundarios ocultos.
 *
 * Por que aparece en Java si Java es orientado a objetos: porque muchos problemas reales
 * son "tomar datos, filtrarlos, transformarlos y agregarlos". Eso se escribe mas claro
 * con lambdas y streams que con cinco bucles anidados.
 *
 * Principios que veras en demos concretas:
 * - Funciones puras: misma entrada, misma salida, sin sorpresas globales.
 * - Inmutabilidad: preferir datos que no cambian (List.of, final).
 * - Transparencia referencial: una expresion se puede sustituir por su valor.
 * - Funciones de primera clase: se pasan como argumentos (lambda).
 * - Funciones de orden superior: reciben o devuelven otras funciones.
 *
 * No es todo o nada: en proyectos Java reales se mezclan estilos. Usa programacion
 * funcional donde simplifique y no fuerces un stream en un bucle que ya es obvio.
 *
 * Indice de demos de este bloque: ejecuta main para ver el orden de lectura.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 03/06/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class U01_ParadigmaFuncional {

    private U01_ParadigmaFuncional() {
    }

    public static void main(String[] args) {
        System.out.println("=== Principios del paradigma funcional ===");
        System.out.println("Funciones puras e inmutabilidad -> U02_FuncionesPurasyInmutabilidad.java");
        System.out.println("Transparencia referencial        -> U03_TransparenciaReferencial.java");
        System.out.println("Funciones de orden superior      -> U04_FuncionesOrdenSuperior.java");
        System.out.println("Currying                         -> U05_Currificacion.java");
        System.out.println("Recursion declarativa            -> U06_RecursionFuncional.java");
        System.out.println("Monadas (Optional, Future)       -> U07_Monadas.java");
        System.out.println("Repaso del subtema               -> U08_Repaso.java");
        System.out.println();
        System.out.println("Lee el JavaDoc de cada archivo antes de ejecutar la demo.");
    }
}
