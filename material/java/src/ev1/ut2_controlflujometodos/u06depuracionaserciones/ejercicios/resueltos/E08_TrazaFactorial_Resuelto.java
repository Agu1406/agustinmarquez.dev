package ev1.ut2_controlflujometodos.u06depuracionaserciones.ejercicios.resueltos;

/**
 * OBJETIVO: Este programa debería calcular el factorial de 5 (120), pero imprime otro
 * valor. Añade una traza con System.out.println dentro del bucle (contador y acumulado),
 * úsala para descubrir el bug y corrígelo. Cuando funcione, borra la traza.
 *
 * SOLUCIÓN: La traza muestra que acumulado vale 0 en todas las vueltas: multiplicar por
 * 0 siempre da 0. El acumulador de un producto debe empezar en 1. En esta versión la
 * traza ya está comentada y la aserción confirma el 120.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E08_TrazaFactorial_Resuelto {
    public static void main(String[] args) {
        int numero = 5;
        int acumulado = 1;
        int contador;

        for (contador = 1; contador <= numero; contador++) {
            acumulado *= contador;
            // System.out.println("[TRAZA] contador=" + contador + " acumulado=" + acumulado);
        }
        assert acumulado == 120 : "El factorial de 5 deberia ser 120";
        System.out.println("Factorial de " + numero + " = " + acumulado);
    }
}
