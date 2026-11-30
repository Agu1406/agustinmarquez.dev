package ev1.ut2_controlflujometodos.u05repaso.ejercicios.resueltos;

/**
 * OBJETIVO: Con un while recorre los codigos 1..4 y aplica a 10 y 3 la operacion de cada codigo con switch: suma, resta, producto y division entera.
 *
 * SOLUCIÓN: Un while recorre los codigos; un switch elige la operacion con los dos operandos y el default marca un codigo invalido.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 29/05/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E18_WhileConSwitchOperacion_Resuelto {

    public static void main(String[] args) {
        int operando1;
        int operando2;
        int codigo;

        operando1 = 10;
        operando2 = 3;
        codigo = 1;

        while (codigo <= 4) {
            switch (codigo) {
                case 1 -> System.out.println(operando1 + " + " + operando2 + " = " + (operando1 + operando2));
                case 2 -> System.out.println(operando1 + " - " + operando2 + " = " + (operando1 - operando2));
                case 3 -> System.out.println(operando1 + " * " + operando2 + " = " + (operando1 * operando2));
                case 4 -> System.out.println(operando1 + " / " + operando2 + " = " + (operando1 / operando2));
                default -> System.out.println("Operacion invalida");
            }
            codigo++;
        }
    }
}
