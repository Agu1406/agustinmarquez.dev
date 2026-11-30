package ev1.ut2_controlflujometodos.u05repaso.teoria;

/**
 * Teoria: bucle {@code do-while} combinado con condicionales.
 *
 * Objetivo: ejecutar al menos una vez y decidir dentro del cuerpo con if o switch.
 *
 * El {@code do-while} encaja bien en menus (mostrar opciones y repetir hasta elegir salir),
 * en validacion de entrada (pedir un dato al menos una vez y repetir si no es valido) y en
 * recuentos descendentes (procesar y luego comprobar si quedan vueltas).
 *
 * Forma general: {@code do { cuerpo con if, switch o lectura } while (condicion);}
 * Fijate en el punto y coma final tras el {@code while}.
 *
 * Ejercicios de referencia: E04, E07, E10, E13, E16, E19, E22, E25 y E28
 * en {@code ejercicios/pendientes} y {@code ejercicios/resueltos}.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 08/06/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class U04_DoWhileConCondicionales {

    public static void main(String[] args) {
        int numero;

        System.out.println("do-while + if: cuenta atras 10..1, solo mayores que 5");
        numero = 10;
        do {
            if (numero > 5) {
                System.out.println(numero);
            }
            numero--;
        } while (numero >= 1);

        System.out.println("\ndo-while + if-else: par o impar (1..4)");
        numero = 1;
        do {
            if (numero % 2 == 0) {
                System.out.println(numero + " par");
            } else {
                System.out.println(numero + " impar");
            }
            numero++;
        } while (numero <= 4);

        System.out.println("\ndo-while + switch: simular menu (1..3)");
        numero = 1;
        do {
            switch (numero) {
                case 1:
                    System.out.println("Alta");
                    break;
                case 2:
                    System.out.println("Consulta");
                    break;
                case 3:
                    System.out.println("Salir");
                    break;
                default:
                    System.out.println("Opcion invalida");
            }
            numero++;
        } while (numero <= 3);
    }
}
