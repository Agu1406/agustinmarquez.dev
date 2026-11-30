package ev1.ut2_controlflujometodos.u04metodos.ejercicios.resueltos;

/**
 * OBJETIVO: Crea cuatro versiones del metodo String describir, para int, double, String y boolean,
 * que devuelvan entero, decimal, texto y logico. Llama a describir(5), describir(5.0),
 * describir("5"), describir(true) y describir('5'). Explica cual elige Java para el char.
 *
 * SOLUCIÓN: Java busca la firma que encaja. Para un char no hay version propia: lo amplia a int y
 * ejecuta describir(int), que devuelve entero.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E60_SobrecargaResolucionAutomatica_Resuelto {
    public static String describir(int valor) {
        return "entero";
    }

    public static String describir(double valor) {
        return "decimal";
    }

    public static String describir(String valor) {
        return "texto";
    }

    public static String describir(boolean valor) {
        return "logico";
    }

    public static void main(String[] args) {
        System.out.println("5 -> " + describir(5));
        System.out.println("5.0 -> " + describir(5.0));
        System.out.println("\"5\" -> " + describir("5"));
        System.out.println("true -> " + describir(true));
        System.out.println("'5' -> " + describir('5'));
    }
}
