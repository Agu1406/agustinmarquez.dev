package ev1.ut2_controlflujometodos.u05repaso.ejercicios.resueltos;

/**
 * OBJETIVO: Con un do-while recorre las categorias 1..3 y muestra su nombre con switch (Alimentacion, Electronica, Hogar).
 *
 * SOLUCIÓN: Un do-while recorre las categorias; un switch muestra el nombre de cada una y el default marca una categoria desconocida.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 29/05/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E25_DoWhileConSwitchCategoria_Resuelto {

    public static void main(String[] args) {
        int categoria;

        categoria = 1;
        do {
            switch (categoria) {
                case 1 -> System.out.println("Categoria 1: Alimentacion");
                case 2 -> System.out.println("Categoria 2: Electronica");
                case 3 -> System.out.println("Categoria 3: Hogar");
                default -> System.out.println("Categoria desconocida");
            }
            categoria++;
        } while (categoria <= 3);
    }
}
