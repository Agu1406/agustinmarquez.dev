package ev1.ut2_controlflujometodos.u05repaso.ejercicios.resueltos;

/**
 * OBJETIVO: Con un do-while recorre del 1 al 12; en cada vuelta calcula la nota simulada 4 + (numero % 7) y muestra Aprobado si es 5 o mas, o Suspenso si no, con if-else.
 *
 * SOLUCIÓN: Un do-while recorre del 1 al 12. La nota simulada se calcula en cada vuelta con 4 + (numero % 7) y un if-else compara nota >= 5.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 29/05/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E07_DoWhileConIfElse_Resuelto {

    public static void main(String[] args) {
        int numero;
        int nota;

        numero = 1;
        do {
            nota = 4 + (numero % 7);
            if (nota >= 5) {
                System.out.println("Nota " + nota + ": Aprobado");
            } else {
                System.out.println("Nota " + nota + ": Suspenso");
            }
            numero++;
        } while (numero <= 12);
    }
}
