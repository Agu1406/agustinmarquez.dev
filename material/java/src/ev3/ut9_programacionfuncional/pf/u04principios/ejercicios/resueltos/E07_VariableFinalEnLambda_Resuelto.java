package ev3.ut9_programacionfuncional.pf.u04principios.ejercicios.resueltos;

// IntUnaryOperator recibe y devuelve int; util para lambdas numericas de un solo argumento.
import java.util.function.IntUnaryOperator;

/**
 * OBJETIVO: Define base=10 y lambda x -> x + base; imprime applyAsInt(5). No reasignes base despues
 * de crear la lambda.
 *
 * SOLUCIÓN: op suma base (10) a 5 e imprime 15. Conceptos: Effective finalness; Closure sobre
 * variable local; IntUnaryOperator SAM.
 * Salida al ejecutar main:
 * 15
 *
 * @author Agustin. A. Marquez. Pina
 * @since 03/06/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E07_VariableFinalEnLambda_Resuelto {
    public static void main(String[] args) {
        // base no se reasigna tras crear la lambda; requisito del compilador Java.
        int base = 10;
        // La lambda captura base del entorno; suma 10 a cualquier x recibido.
        IntUnaryOperator sumarBase = valorEntrada -> valorEntrada + base;
        // applyAsInt(5) evalua 5+10 e imprime 15 confirmando la captura de base.
        System.out.println(sumarBase.applyAsInt(5));
    }
}
