package ev1.ut2_controlflujometodos.u06depuracionaserciones.ejercicios.pendientes;

/**
 * OBJETIVO: Este programa debería calcular el factorial de 5 (120), pero imprime otro
 * valor. Añade una traza con System.out.println dentro del bucle (contador y acumulado),
 * úsala para descubrir el bug y corrígelo. Cuando funcione, borra la traza.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E08_TrazaFactorial_Pendiente {
    public static void main(String[] args) {
        int numero = 5;
        int acumulado = 0;
        int contador;

        for (contador = 1; contador <= numero; contador++) {
            acumulado *= contador;
            // TODO: traza con println
        }
        System.out.println("Factorial de " + numero + " = " + acumulado);
    }
}
