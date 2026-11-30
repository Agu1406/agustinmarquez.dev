package ev1.ut2_controlflujometodos.u04metodos.ejercicios.resueltos;

/**
 * OBJETIVO: Crea el metodo void mostrarLinea, que imprima 20 guiones. Llamalo tres veces desde
 * main, intercalando dos textos entre las lineas.
 *
 * SOLUCIÓN: Un mismo metodo se puede llamar todas las veces que haga falta sin copiar el codigo.
 * main alterna llamadas y println.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E02_LlamarVariasVeces_Resuelto {
    public static void mostrarLinea() {
        System.out.println("--------------------");
    }

    public static void main(String[] args) {
        mostrarLinea();
        System.out.println("Titulo del programa");
        mostrarLinea();
        System.out.println("Contenido principal");
        mostrarLinea();
    }
}
