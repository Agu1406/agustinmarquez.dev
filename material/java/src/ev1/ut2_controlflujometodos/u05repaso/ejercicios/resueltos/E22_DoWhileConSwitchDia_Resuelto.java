package ev1.ut2_controlflujometodos.u05repaso.ejercicios.resueltos;

/**
 * OBJETIVO: Con un do-while recorre los codigos 1..7 y muestra el nombre del dia con switch (1 = Lunes).
 *
 * SOLUCIÓN: Un do-while recorre los codigos; un switch traduce cada uno a su dia y el default marca un codigo invalido.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 29/05/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E22_DoWhileConSwitchDia_Resuelto {

    public static void main(String[] args) {
        int codigo;

        codigo = 1;
        do {
            switch (codigo) {
                case 1 -> System.out.println("Lunes");
                case 2 -> System.out.println("Martes");
                case 3 -> System.out.println("Miercoles");
                case 4 -> System.out.println("Jueves");
                case 5 -> System.out.println("Viernes");
                case 6 -> System.out.println("Sabado");
                case 7 -> System.out.println("Domingo");
                default -> System.out.println("Codigo invalido");
            }
            codigo++;
        } while (codigo <= 7);
    }
}
