package ev2.ut5_pooexcepcionesio.u02excepciones.ejercicios.resueltos;

/**
 * OBJETIVO: Divide 10 entre 0 dentro de un {@code try}. Captura {@code ArithmeticException}
 * con UN solo {@code catch} y muestra un mensaje claro.
 *
 * SOLUCIÓN: La division entera entre cero lanza {@code ArithmeticException}. Sin
 * {@code try-catch} el programa se pararia; con el {@code catch} se informa y sigue.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 29/04/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E02_Aritmetica_Resuelto {

    public static void main(String[] args) {
        int dividendo;
        int divisor;
        int resultado;

        dividendo = 10;
        divisor = 0;
        try {
            resultado = dividendo / divisor;
            System.out.println("Resultado: " + resultado);
        } catch (ArithmeticException e) {
            System.out.println("Error controlado: no se puede dividir entre cero.");
        }
    }
}
