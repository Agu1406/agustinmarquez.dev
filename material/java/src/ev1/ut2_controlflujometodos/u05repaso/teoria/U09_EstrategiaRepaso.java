package ev1.ut2_controlflujometodos.u05repaso.teoria;

/**
 * Teoria: estrategia de estudio y resolucion en el repaso UT2.
 *
 * Objetivo: abordar los 30 ejercicios y los problemas de examen con metodo, no a ciegas.
 *
 * Paso 1, leer el enunciado y clasificar: identifica el bucle (for, while, do-while),
 * identifica la condicional (if, if-else, switch) y detecta si necesitas contador,
 * acumulador o menu (ver {@link U05_AcumuladoresYContadores}).
 *
 * Paso 2, esqueleto minimo antes de detalles: variables al inicio, bucle elegido,
 * condicional dentro y actualizar el contador en while y do-while.
 *
 * Paso 3, probar con valores pequenos: limite 5 en lugar de 100 y 2 o 3 opciones de menu.
 * Comprueba casos borde (0, negativos, opcion invalida en switch).
 *
 * Orden de estudio sugerido: teoria U01 a U09 en {@code teoria/}, ejercicios E01 a E10
 * (un patron de cada combinacion principal), E11 a E20 (variantes con algo mas de logica),
 * E21 a E30 (consolidacion) y las practicas de {@code practicas/pruebaslibres2023} si
 * preparas examen. El cierre del subtema es {@link U10_Repaso}.
 *
 * Errores frecuentes: olvidar actualizar el contador en {@code while}, usar {@code =}
 * en lugar de {@code ==} en condiciones, no poner {@code break} en un {@code switch}
 * clasico cuando hace falta y mezclar tipos de bucle sin motivo.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 08/06/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class U09_EstrategiaRepaso {

    public static void main(String[] args) {
        System.out.println("Estrategia de repaso UT2");
        System.out.println("[1] - Clasifica el enunciado: bucle + condicional + contador.");
        System.out.println("[2] - Escribe el esqueleto: variables, bucle, condicional.");
        System.out.println("[3] - Prueba con valores pequenos y casos borde.");
    }
}
