package ev1.ut2_controlflujometodos.u05repaso.ejercicios.resueltos;

/**
 * OBJETIVO: Con un do-while simula las edades de 14 a 22 y clasifica cada una como mayor o menor de edad con if-else.
 *
 * SOLUCIÓN: Un do-while sube la edad de 14 a 22; un if-else compara edad >= 18 y muestra la clasificacion.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 29/05/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E16_DoWhileConIfElseEdad_Resuelto {

    public static void main(String[] args) {
        int edad;

        edad = 14;
        do {
            if (edad >= 18) {
                System.out.println(edad + " anos: mayor de edad");
            } else {
                System.out.println(edad + " anos: menor de edad");
            }
            edad++;
        } while (edad <= 22);
    }
}
