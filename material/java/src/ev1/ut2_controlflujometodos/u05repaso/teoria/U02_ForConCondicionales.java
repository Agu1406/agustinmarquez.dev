package ev1.ut2_controlflujometodos.u05repaso.teoria;

/**
 * Teoria: bucle {@code for} combinado con condicionales.
 *
 * Objetivo: recorrer un rango conocido y aplicar decisiones en cada vuelta.
 *
 * Patron tipico: el {@code for} controla cuantas veces iteras; el {@code if} o el
 * {@code switch} decide que hacer con cada valor.
 *
 * for + if: filtrar (solo multiplos de 3, solo vocales, solo primos).
 * for + if-else: clasificar cada numero (par o impar, mayor o menor que un limite).
 * for + switch: traducir un indice a etiquetas (dias, notas, estaciones).
 *
 * Ejercicios de referencia: E01, E03, E05, E08, E11, E14, E17, E20, E23, E26 y E29
 * en {@code ejercicios/pendientes} y {@code ejercicios/resueltos}.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 08/06/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class U02_ForConCondicionales {

    public static void main(String[] args) {
        int indice;

        System.out.println("for + if: multiplos de 3 (1..15)");
        for (indice = 1; indice <= 15; indice++) {
            if (indice % 3 == 0) {
                System.out.println(indice);
            }
        }

        System.out.println("\nfor + if-else: par o impar (1..6)");
        for (indice = 1; indice <= 6; indice++) {
            if (indice % 2 == 0) {
                System.out.println(indice + " PAR");
            } else {
                System.out.println(indice + " IMPAR");
            }
        }

        System.out.println("\nfor + switch: dias (1..3)");
        for (indice = 1; indice <= 3; indice++) {
            switch (indice) {
                case 1:
                    System.out.println("Lunes");
                    break;
                case 2:
                    System.out.println("Martes");
                    break;
                case 3:
                    System.out.println("Miercoles");
                    break;
                default:
                    System.out.println("Otro dia");
            }
        }
    }
}
