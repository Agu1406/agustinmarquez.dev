package ev3.ut9_programacionfuncional.pf.u01lambda.ejercicios.resueltos;



/**
 * OBJETIVO: Completa la interfaz Calculadora y en main crea una instancia lambda que multiplique
 * dos enteros. Imprime calcular(6, 7).
 *
 * SOLUCIÓN: Define Calculadora con calcular, asigna (factorA, factorB) -> factorA * factorB e
 * imprime el producto de 6 y 7. Conceptos: @FunctionalInterface y contrato SAM; Lambda asignable a
 * tipo funcional propio; Sustitucion de clase anonima por expresion lambda.
 * Salida al ejecutar main:
 * 42
 *
 * @author Agustin. A. Marquez. Pina
 * @since 03/06/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E08_SamCalculadoraMultiplicar_Resuelto {
    @FunctionalInterface
    // @FunctionalInterface garantiza una unica firma abstracta compatible con lambda.
    interface Calculadora {
        // calcular(int,int) es el metodo que la lambda debe implementar implicitamente.
        int calcular(int factorA, int factorB);
    }


    public static void main(String[] args) {
        // Instancia de Calculadora como lambda: producto de factorA y factorB.
        Calculadora mult = (factorA, factorB) -> factorA * factorB;
        // Invoca calcular con 6 y 7; la salida 42 valida la multiplicacion de la lambda.
        System.out.println(mult.calcular(6, 7));
    }
}
