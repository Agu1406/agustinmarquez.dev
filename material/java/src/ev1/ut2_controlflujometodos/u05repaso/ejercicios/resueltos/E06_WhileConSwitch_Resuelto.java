package ev1.ut2_controlflujometodos.u05repaso.ejercicios.resueltos;

/**
 * OBJETIVO: Con un while recorre los meses 1..12 y muestra el nombre de cada mes con switch.
 *
 * SOLUCIÓN: Un while recorre los codigos de mes; un switch devuelve el nombre y el default marca un mes invalido. El contador sube al final de cada vuelta.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 29/05/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E06_WhileConSwitch_Resuelto {

    public static void main(String[] args) {
        int mes;

        mes = 1;
        while (mes <= 12) {
            switch (mes) {
                case 1 -> System.out.println("Enero");
                case 2 -> System.out.println("Febrero");
                case 3 -> System.out.println("Marzo");
                case 4 -> System.out.println("Abril");
                case 5 -> System.out.println("Mayo");
                case 6 -> System.out.println("Junio");
                case 7 -> System.out.println("Julio");
                case 8 -> System.out.println("Agosto");
                case 9 -> System.out.println("Septiembre");
                case 10 -> System.out.println("Octubre");
                case 11 -> System.out.println("Noviembre");
                case 12 -> System.out.println("Diciembre");
                default -> System.out.println("Mes invalido");
            }
            mes++;
        }
    }
}
