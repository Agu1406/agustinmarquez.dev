package ev1.ut2_controlflujometodos.u04metodos.ejercicios.resueltos;

/**
 * OBJETIVO: Crea dos versiones del metodo maximo: una con dos int que devuelva int y otra con dos
 * double que devuelva double. En main llama a las dos y observa cual elige Java.
 *
 * SOLUCIÓN: Mismo nombre, distinto tipo de parametros: Java elige la version segun los argumentos
 * de la llamada.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E51_SobrecargaMaximo_Resuelto {
    public static int maximo(int primero, int segundo) {
        return primero >= segundo ? primero : segundo;
    }

    public static double maximo(double primero, double segundo) {
        return primero >= segundo ? primero : segundo;
    }

    public static void main(String[] args) {
        System.out.println("Maximo int: " + maximo(3, 7));
        System.out.println("Maximo double: " + maximo(3.5, 2.1));
    }
}
