package ev1.ut2_controlflujometodos.u04metodos.ejercicios.resueltos;

/**
 * OBJETIVO: Crea los metodos void mostrarTitulo y mostrarOpciones, y un tercero mostrarMenu que
 * llame a los dos anteriores. Desde main llama solo a mostrarMenu.
 *
 * SOLUCIÓN: Un metodo puede llamar a otros metodos. main queda limpio y la logica del menu vive en
 * mostrarMenu.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E07_MetodoLlamaAMetodo_Resuelto {
    public static void mostrarTitulo() {
        System.out.println("MENU PRINCIPAL");
    }

    public static void mostrarOpciones() {
        System.out.println("[1] - Sumar");
        System.out.println("[2] - Restar");
        System.out.println("[0] - Salir");
    }

    public static void mostrarMenu() {
        mostrarTitulo();
        mostrarOpciones();
    }

    public static void main(String[] args) {
        mostrarMenu();
    }
}
