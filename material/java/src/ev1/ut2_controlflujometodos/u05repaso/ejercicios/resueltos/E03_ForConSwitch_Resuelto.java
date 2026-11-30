package ev1.ut2_controlflujometodos.u05repaso.ejercicios.resueltos;

/**
 * OBJETIVO: Con un for recorre del 1 al 7 y muestra el nombre del dia de la semana con switch (1 = Lunes).
 *
 * SOLUCIÓN: Un for recorre los codigos 1 a 7 y un switch traduce cada codigo a su dia; el default cubre codigos fuera de rango.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 29/05/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E03_ForConSwitch_Resuelto {

    public static void main(String[] args) {
        int dia;

        for (dia = 1; dia <= 7; dia++) {
            switch (dia) {
                case 1 -> System.out.println("Lunes");
                case 2 -> System.out.println("Martes");
                case 3 -> System.out.println("Miercoles");
                case 4 -> System.out.println("Jueves");
                case 5 -> System.out.println("Viernes");
                case 6 -> System.out.println("Sabado");
                case 7 -> System.out.println("Domingo");
                default -> System.out.println("Dia invalido");
            }
        }
    }
}
