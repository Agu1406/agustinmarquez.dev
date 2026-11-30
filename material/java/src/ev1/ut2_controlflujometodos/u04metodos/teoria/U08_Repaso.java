package ev1.ut2_controlflujometodos.u04metodos.teoria;

/**
 * OBJETIVO: Repaso de métodos — void, return, parámetros y sobrecarga en un solo sitio.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class U08_Repaso {

    public static void main(String[] args) {
        mostrarTitulo();
        int suma = sumar(4, 6);
        System.out.println("suma=" + suma);
        System.out.println("doble int=" + doble(5));
        System.out.println("doble double=" + doble(2.5));
    }

    static void mostrarTitulo() {
        System.out.println("\nRepaso metodos");
    }

    static int sumar(int izquierda, int derecha) {
        return izquierda + derecha;
    }

    static int doble(int valor) {
        return valor * 2;
    }

    static double doble(double valor) {
        return valor * 2.0;
    }
}
