package ev1.ut2_controlflujometodos.u05repaso.ejercicios.resueltos;

/**
 * OBJETIVO: Con un for simula las opciones 1..5 de un menu (Nuevo, Abrir, Guardar, Imprimir, Salir) con switch.
 *
 * SOLUCIÓN: Un for recorre las opciones sin teclado; un switch muestra la accion de cada una y el default marca una opcion invalida.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 29/05/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E26_ForConSwitchMenu_Resuelto {

    public static void main(String[] args) {
        int opcion;

        for (opcion = 1; opcion <= 5; opcion++) {
            switch (opcion) {
                case 1 -> System.out.println("Nuevo");
                case 2 -> System.out.println("Abrir");
                case 3 -> System.out.println("Guardar");
                case 4 -> System.out.println("Imprimir");
                case 5 -> System.out.println("Salir");
                default -> System.out.println("Opcion invalida");
            }
        }
    }
}
