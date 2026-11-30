package ev1.ut2_controlflujometodos.u05repaso.teoria;

/**
 * Teoria: bucle {@code while} combinado con condicionales.
 *
 * Objetivo: repetir mientras se cumpla una condicion y decidir en cada paso con if o switch.
 *
 * El {@code while} es util cuando el numero de vueltas no esta fijado en un rango simple
 * (por ejemplo, leer hasta agotar datos o procesar hasta que un contador llegue a un tope).
 *
 * while + if-else: clasificar valores mientras avanzas un contador.
 * while + if: mostrar solo los que cumplen una propiedad.
 * while + switch: elegir accion segun codigo mientras el bucle sigue activo.
 *
 * Recuerda: actualiza la variable de control dentro del {@code while}
 * ({@code contador++}, {@code numero /= 10}) para evitar bucles infinitos.
 *
 * Ejercicios de referencia: E02, E06, E09, E12, E15, E18, E21, E24, E27 y E30
 * en {@code ejercicios/pendientes} y {@code ejercicios/resueltos}.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 08/06/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class U03_WhileConCondicionales {

    public static void main(String[] args) {
        int contador;

        System.out.println("while + if-else: PAR o IMPAR (1..8)");
        contador = 1;
        while (contador <= 8) {
            if (contador % 2 == 0) {
                System.out.println(contador + " PAR");
            } else {
                System.out.println(contador + " IMPAR");
            }
            contador++;
        }

        System.out.println("\nwhile + if: solo mayores que 5 (1..8)");
        contador = 1;
        while (contador <= 8) {
            if (contador > 5) {
                System.out.println(contador);
            }
            contador++;
        }

        System.out.println("\nwhile + switch: operaciones (1..3)");
        contador = 1;
        while (contador <= 3) {
            switch (contador) {
                case 1:
                    System.out.println("Sumar");
                    break;
                case 2:
                    System.out.println("Restar");
                    break;
                case 3:
                    System.out.println("Salir");
                    break;
                default:
                    System.out.println("Desconocido");
            }
            contador++;
        }
    }
}
