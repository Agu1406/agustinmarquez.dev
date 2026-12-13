package ev1.ut2_controlflujometodos.u05repaso.ejercicios.resueltos;

/**
 * OBJETIVO: Con un while recorre los meses 1..12 y muestra el nombre de cada mes con switch.
 *
 * SOLUCIÓN: Un while recorre los codigos de mes; un switch devuelve el nombre y el default marca un mes invalido. El contador sube al final de cada vuelta.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 29/05/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/agustinmarquez.dev">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E06_WhileConSwitch_Resuelto {

    public static void main(String[] args) {
        int mes;

        mes = 1;
        while (mes <= 12) {
            switch (mes) {
                case 1 -> System.out.println("Enero"), 2 -> System.out.println("Febrero"), 3 -> System.out.println("Marzo"), 4 -> System.out.println("Abril"), 5 -> System.out.println("Mayo"), 6 -> System.out.println("Junio"), 7 -> System.out.println("Julio"), 8 -> System.out.println("Agosto"), 9 -> System.out.println("Septiembre"), 10 -> System.out.println("Octubre"), 11 -> System.out.println("Noviembre"), 12 -> System.out.println("Diciembre");
                default -> System.out.println("Mes invalido");
            }
            mes++;
        }
    }
}
