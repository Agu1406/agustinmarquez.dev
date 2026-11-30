package ev1.ut2_controlflujometodos.u01operadoresybasicos.ejercicios.resueltos;

/**
 * OBJETIVO: Crea el lado de un cuadrado, calcula el perímetro
 * y muestra el resultado.
 *
 *
 * SOLUCIÓN: {@code perimetro = 4 * lado}. Con lado 5 sale 20.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E24_PerimetroCuadrado_Resuelto {
    public static void main(String[] args) {
        int lado = 5;
        int perimetro;

        perimetro = 4 * lado;
        System.out.println(perimetro);
    }
}
