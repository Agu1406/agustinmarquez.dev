package ev1.ut2_controlflujometodos.u04metodos.ejercicios.resueltos;

import java.util.Scanner;

/**
 * OBJETIVO: Crea el metodo String describirEstado, que reciba un boolean activo y devuelva Activo
 * o Inactivo. En main lee 1 (activo) o 0 (inactivo) y convierte la opcion a boolean antes de
 * llamar.
 *
 * SOLUCIÓN: La comparacion opcion == 1 produce el boolean que se pasa como argumento al metodo.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E35_ParametroBoolean_Resuelto {
    public static String describirEstado(boolean activo) {
        if (activo) {
            return "Activo";
        }
        return "Inactivo";
    }

    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int opcion;
        boolean activo;
        System.out.print("1 = activo, 0 = inactivo: ");
        opcion = teclado.nextInt();
        activo = opcion == 1;
        System.out.println("Estado: " + describirEstado(activo));
    }
}
