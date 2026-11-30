package ev1.ut2_controlflujometodos.u05repaso.ejercicios.resueltos;

/**
 * OBJETIVO: Con un do-while simula las opciones 1..4 de un menu (Alta, Baja, Consulta, Salir) con switch.
 *
 * SOLUCIÓN: Un do-while recorre las opciones 1 a 4 sin teclado; un switch muestra la accion de cada una y el default marca una opcion invalida.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 29/05/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E10_DoWhileConSwitchMenu_Resuelto {

    public static void main(String[] args) {
        int opcion;

        opcion = 1;
        do {
            switch (opcion) {
                case 1 -> System.out.println("Alta");
                case 2 -> System.out.println("Baja");
                case 3 -> System.out.println("Consulta");
                case 4 -> System.out.println("Salir");
                default -> System.out.println("Opcion invalida");
            }
            opcion++;
        } while (opcion <= 4);
    }
}
