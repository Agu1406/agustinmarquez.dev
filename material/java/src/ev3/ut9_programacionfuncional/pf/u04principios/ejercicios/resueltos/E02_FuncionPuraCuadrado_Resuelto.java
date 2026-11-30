package ev3.ut9_programacionfuncional.pf.u04principios.ejercicios.resueltos;



/**
 * OBJETIVO: Implementa cuadrado(int) puro e imprime cuadrado(4) dos veces (debe salir 16 ambas).
 *
 * SOLUCIÓN: cuadrado(4) devuelve 16 en ambas llamadas e imprime dos veces el mismo valor.
 * Conceptos: Referential transparency; Sin estado mutable compartido; Metodo puro testeable.
 * Salida al ejecutar main:
 * 16
 * 16
 *
 * @author Agustin. A. Marquez. Pina
 * @since 03/06/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E02_FuncionPuraCuadrado_Resuelto {
    // cuadrado(int) no lee estado global ni imprime; solo calcula numero*numero.
    static int cuadrado(int numero) { return numero * numero; }


    public static void main(String[] args) {
        // Primera invocacion cuadrado(4); demuestra determinismo de funcion pura.
        System.out.println(cuadrado(4));
        // Segunda llamada con mismo argumento devuelve 16 otra vez (referential transparency).
        System.out.println(cuadrado(4));
    }
}
