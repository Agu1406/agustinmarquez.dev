package ev3.ut9_programacionfuncional.pf.u01lambda.ejercicios.pendientes;



/**
 * OBJETIVO: Completa la interfaz Calculadora y en main crea una instancia lambda que multiplique
 * dos enteros. Imprime calcular(6, 7).
 * Salida esperada al ejecutar main:
 * 42
 *
 * @author Agustin. A. Marquez. Pina
 * @since 03/06/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E08_SamCalculadoraMultiplicar_Pendiente {
    @FunctionalInterface
    interface Calculadora {
        int calcular(int factorA, int factorB);
    }

    public static void main(String[] args) {
        // TODO: interfaz funcional Calculadora con int calcular(int factorA, int factorB)
        // TODO: Calculadora mult = (a,b) -> a*b; imprimir mult.calcular(6,7)
    }
}
